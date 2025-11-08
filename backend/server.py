from fastapi import FastAPI, APIRouter, HTTPException, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from emergentintegrations.llm.chat import LlmChat, UserMessage
import firebase_admin
from firebase_admin import credentials, auth as firebase_auth

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Firebase Admin SDK (for token verification only)
try:
    firebase_admin.get_app()
except ValueError:
    # Initialize with minimal config - just for token verification
    cred = credentials.Certificate({
        "type": "service_account",
        "project_id": "street-smart-app",
        "private_key": "dummy_key",
        "client_email": "dummy@street-smart-app.iam.gserviceaccount.com",
    })

# Models
class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    firebase_uid: str
    email: str
    display_name: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class QueryRequest(BaseModel):
    query: str
    user_id: Optional[str] = None

class QueryResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    query: str
    response: str
    user_id: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ComplaintRequest(BaseModel):
    description: str
    user_id: Optional[str] = None

class ComplaintResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    description: str
    complaint_text: str
    user_id: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class GlossaryTerm(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    term: str
    definition: str

# Initialize LLM Chat
EMERGENT_KEY = os.environ.get('EMERGENT_LLM_KEY')

@api_router.get("/")
async def root():
    return {"message": "Street Smart: Pocket Lawyer API"}

# User endpoints
@api_router.post("/users", response_model=User)
async def create_or_get_user(user_data: dict):
    """Create or get user by Firebase UID"""
    existing_user = await db.users.find_one({"firebase_uid": user_data["firebase_uid"]}, {"_id": 0})
    
    if existing_user:
        if isinstance(existing_user.get('created_at'), str):
            existing_user['created_at'] = datetime.fromisoformat(existing_user['created_at'])
        return existing_user
    
    user = User(**user_data)
    doc = user.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.users.insert_one(doc)
    return user

# Legal Query endpoint with AI
@api_router.post("/query", response_model=QueryResponse)
async def process_query(request: QueryRequest):
    """Process legal query with AI"""
    try:
        # Check if query exists in cache
        cached = await db.queries.find_one({"query": request.query}, {"_id": 0})
        if cached:
            if isinstance(cached.get('created_at'), str):
                cached['created_at'] = datetime.fromisoformat(cached['created_at'])
            return cached
        
        # Use AI to generate response
        chat = LlmChat(
            api_key=EMERGENT_KEY,
            session_id=str(uuid.uuid4()),
            system_message="You are a legal expert specializing in Indian Motor Vehicles Act and traffic laws. Provide concise, professional lawyer-style answers. Format responses as: '✅ Yes/No, [action needed]. Reason: [legal explanation with relevant section].' or '⚠️ [warning/advice]. Explanation: [details].'"
        ).with_model("openai", "gpt-4o")
        
        user_message = UserMessage(text=request.query)
        ai_response = await chat.send_message(user_message)
        
        # Save to database
        query_response = QueryResponse(
            query=request.query,
            response=ai_response,
            user_id=request.user_id
        )
        
        doc = query_response.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        await db.queries.insert_one(doc)
        
        return query_response
    except Exception as e:
        logging.error(f"Error processing query: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Query history
@api_router.get("/queries/history", response_model=List[QueryResponse])
async def get_query_history(user_id: Optional[str] = None, limit: int = 50):
    """Get query history"""
    filter_query = {"user_id": user_id} if user_id else {}
    queries = await db.queries.find(filter_query, {"_id": 0}).sort("created_at", -1).limit(limit).to_list(limit)
    
    for query in queries:
        if isinstance(query.get('created_at'), str):
            query['created_at'] = datetime.fromisoformat(query['created_at'])
    
    return queries

# Offline queries (top 50 most common)
@api_router.get("/offline/queries", response_model=List[QueryResponse])
async def get_offline_queries():
    """Get top 50 cached queries for offline use"""
    queries = await db.queries.find({}, {"_id": 0}).limit(50).to_list(50)
    
    for query in queries:
        if isinstance(query.get('created_at'), str):
            query['created_at'] = datetime.fromisoformat(query['created_at'])
    
    return queries

# Complaint Generator
@api_router.post("/complaint/generate", response_model=ComplaintResponse)
async def generate_complaint(request: ComplaintRequest):
    """Generate legal complaint draft"""
    try:
        chat = LlmChat(
            api_key=EMERGENT_KEY,
            session_id=str(uuid.uuid4()),
            system_message="You are a legal expert who drafts professional complaints. Generate formal complaint letters following Indian legal format with proper structure: To, From, Subject, Date, Body with numbered points, and closing."
        ).with_model("openai", "gpt-4o")
        
        user_message = UserMessage(text=f"Generate a formal legal complaint for: {request.description}")
        complaint_text = await chat.send_message(user_message)
        
        complaint_response = ComplaintResponse(
            description=request.description,
            complaint_text=complaint_text,
            user_id=request.user_id
        )
        
        doc = complaint_response.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        await db.complaints.insert_one(doc)
        
        return complaint_response
    except Exception as e:
        logging.error(f"Error generating complaint: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Glossary
@api_router.get("/glossary", response_model=List[GlossaryTerm])
async def get_glossary():
    """Get legal glossary terms"""
    terms = await db.glossary.find({}, {"_id": 0}).to_list(1000)
    return terms

# Seed glossary data if empty
@app.on_event("startup")
async def seed_glossary():
    count = await db.glossary.count_documents({})
    if count == 0:
        glossary_data = [
            {"id": str(uuid.uuid4()), "term": "Section 129 MV Act", "definition": "Mandatory use of protective headgear for two-wheeler riders and passengers."},
            {"id": str(uuid.uuid4()), "term": "Section 183 MV Act", "definition": "Penalty for driving without a valid license - fine up to ₹5,000 and/or imprisonment."},
            {"id": str(uuid.uuid4()), "term": "Section 177 MV Act", "definition": "General provision for punishment of traffic rule violations."},
            {"id": str(uuid.uuid4()), "term": "Section 185 MV Act", "definition": "Driving under the influence of alcohol or drugs - fine up to ₹10,000 and/or imprisonment."},
            {"id": str(uuid.uuid4()), "term": "Challan", "definition": "Traffic ticket or fine issued for violating traffic rules."},
            {"id": str(uuid.uuid4()), "term": "RC (Registration Certificate)", "definition": "Official document proving vehicle registration with transport authority."},
            {"id": str(uuid.uuid4()), "term": "DL (Driving License)", "definition": "Official permit to drive a motor vehicle on public roads."},
            {"id": str(uuid.uuid4()), "term": "PUC Certificate", "definition": "Pollution Under Control certificate - mandatory for all vehicles."},
            {"id": str(uuid.uuid4()), "term": "Third Party Insurance", "definition": "Mandatory insurance covering damage to third party property or persons."},
            {"id": str(uuid.uuid4()), "term": "Section 194 MV Act", "definition": "Penalty for driving without insurance - fine up to ₹2,000 and/or imprisonment."}
        ]
        await db.glossary.insert_many(glossary_data)
        logging.info("Glossary seeded successfully")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Send, Bot, User as UserIcon, Loader2, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from 'react-toastify';
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ChatbotPage = ({ user }) => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm your AI legal assistant. I can help you with:\n\n• Traffic law queries and violations\n• Legal advice on Motor Vehicles Act\n• Understanding fines and penalties\n• Legal terminology explanations\n\nHow can I assist you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(`${API}/query`, {
        query: input,
        user_id: user?.id,
      });

      const assistantMessage = {
        role: "assistant",
        content: response.data.response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      toast.success("Response received!");
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to get response. Please try again.");
      
      const errorMessage = {
        role: "assistant",
        content: "I apologize, but I'm having trouble processing your request. Please try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    "What is the fine for not wearing a helmet?",
    "Is PUC certificate mandatory?",
    "What happens if I drive without a license?",
    "Penalty for drunk driving in India?",
  ];

  const handleQuickQuestion = (question) => {
    setInput(question);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0f0f1e] pt-24 pb-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto max-w-5xl"
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="relative">
            <MessageSquare className="h-12 w-12 text-teal-400" />
            <Sparkles className="h-6 w-6 text-cyan-400 absolute -top-1 -right-1 animate-pulse" />
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">AI Legal Assistant</h1>
            <p className="text-gray-400 text-sm">Chat with your pocket lawyer</p>
          </div>
        </div>

        <Card className="bg-[#1a1a2e]/80 backdrop-blur-xl border-teal-500/30 shadow-2xl shadow-teal-500/20" data-testid="chatbot-card">
          <CardHeader className="border-b border-teal-500/20 bg-gradient-to-r from-teal-900/20 to-cyan-900/20">
            <CardTitle className="text-xl text-teal-400 flex items-center gap-2">
              <Bot className="h-6 w-6" />
              Live Chat
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {/* Messages Area */}
            <ScrollArea className="h-[500px] p-6" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                    data-testid={`message-${index}`}
                  >
                    <Avatar className={`h-10 w-10 ${message.role === "assistant" ? "bg-gradient-to-br from-teal-600 to-cyan-600" : "bg-gradient-to-br from-gray-700 to-gray-800"} shadow-lg`}>
                      <AvatarFallback className="bg-transparent">
                        {message.role === "assistant" ? <Bot className="h-5 w-5 text-white" /> : <UserIcon className="h-5 w-5 text-white" />}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`flex-1 max-w-[80%] rounded-2xl p-4 shadow-lg ${
                        message.role === "assistant"
                          ? "bg-gradient-to-br from-[#0f0f1e] to-[#1a1a2e] border border-teal-500/30"
                          : "bg-gradient-to-br from-teal-600 to-cyan-600"
                      }`}
                    >
                      <p className="text-sm text-white whitespace-pre-wrap leading-relaxed">{message.content}</p>
                      <span className="text-xs text-white/60 mt-2 block">
                        {message.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                  </motion.div>
                ))}
                {loading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-3"
                  >
                    <Avatar className="h-10 w-10 bg-gradient-to-br from-teal-600 to-cyan-600 shadow-lg">
                      <AvatarFallback className="bg-transparent">
                        <Bot className="h-5 w-5 text-white" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-gradient-to-br from-[#0f0f1e] to-[#1a1a2e] border border-teal-500/30 rounded-2xl p-4 shadow-lg">
                      <Loader2 className="h-5 w-5 animate-spin text-teal-400" />
                    </div>
                  </motion.div>
                )}
              </div>
            </ScrollArea>

            {/* Quick Questions */}
            {messages.length === 1 && (
              <div className="px-6 py-4 border-t border-teal-500/20 bg-[#0f0f1e]/50">
                <p className="text-sm text-gray-300 mb-3 font-medium">Quick questions:</p>
                <div className="grid grid-cols-2 gap-2">
                  {quickQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickQuestion(question)}
                      className="text-xs border-teal-500/30 text-gray-200 hover:bg-teal-900/30 hover:border-teal-400 justify-start text-left h-auto py-3 transition-all"
                    >
                      {question}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-6 border-t border-teal-500/20 bg-gradient-to-r from-teal-900/10 to-cyan-900/10">
              <div className="flex gap-3">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your legal question here..."
                  className="bg-[#0f0f1e] border-teal-500/30 text-gray-200 resize-none focus:border-teal-400 transition-all"
                  rows={2}
                  data-testid="chat-input"
                />
                <Button
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 self-end shadow-lg shadow-teal-500/30"
                  data-testid="send-button"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default ChatbotPage;
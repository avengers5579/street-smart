import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Send, Download } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ComplaintGenerator = ({ user }) => {
  const [description, setDescription] = useState("");
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    setLoading(true);
    try {
      const response = await axios.post(`${API}/complaint/generate`, {
        description: description,
        user_id: user.id,
      });

      setComplaint(response.data);
      toast.success("Complaint generated successfully!");
    } catch (error) {
      console.error("Error generating complaint:", error);
      toast.error("Failed to generate complaint. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!complaint) return;

    const blob = new Blob([complaint.complaint_text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `complaint_${new Date().toISOString().split("T")[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Complaint downloaded!");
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
          <FileText className="h-10 w-10 text-teal-400" />
          <h1 className="text-4xl font-bold text-teal-400">Complaint Generator</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Form */}
          <Card className="bg-[#1a1a2e]/60 backdrop-blur-lg border-teal-500/20" data-testid="complaint-input-card">
            <CardHeader>
              <CardTitle className="text-2xl text-teal-400">Describe Your Issue</CardTitle>
              <CardDescription className="text-gray-400">
                Provide details about your legal complaint
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleGenerate} className="space-y-4">
                <Textarea
                  placeholder="Example: I want to file a complaint against a traffic police officer who issued an unfair challan without proper evidence..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-[300px] bg-[#0f0f1e] border-teal-500/30 text-gray-200"
                  data-testid="complaint-description-input"
                />
                <Button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700"
                  disabled={loading || !description.trim()}
                  data-testid="generate-complaint-button"
                >
                  {loading ? (
                    "Generating..."
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Generate Complaint
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Generated Complaint */}
          <Card className="bg-[#1a1a2e]/60 backdrop-blur-lg border-teal-500/20" data-testid="complaint-output-card">
            <CardHeader>
              <CardTitle className="text-2xl text-teal-400">Generated Complaint</CardTitle>
              <CardDescription className="text-gray-400">
                Professional legal complaint draft
              </CardDescription>
            </CardHeader>
            <CardContent>
              {complaint ? (
                <div className="space-y-4">
                  <div className="p-4 bg-[#0f0f1e] rounded-lg border border-teal-500/20 min-h-[300px] max-h-[400px] overflow-y-auto">
                    <p className="text-gray-300 whitespace-pre-wrap text-sm" data-testid="complaint-text">
                      {complaint.complaint_text}
                    </p>
                  </div>
                  <Button
                    onClick={handleDownload}
                    className="w-full bg-teal-600 hover:bg-teal-700"
                    data-testid="download-complaint-button"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Complaint
                  </Button>
                </div>
              ) : (
                <div className="flex items-center justify-center h-[300px] text-gray-500">
                  <p>Your generated complaint will appear here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
};

export default ComplaintGenerator;
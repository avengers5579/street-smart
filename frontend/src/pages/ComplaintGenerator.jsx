import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Send, Download, Sparkles, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from 'react-toastify';
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ComplaintGenerator = ({ user }) => {
  const [description, setDescription] = useState("");
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!description.trim()) {
      toast.warning("Please provide a description for your complaint.");
      return;
    }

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
    toast.success("Complaint downloaded successfully!");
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
            <FileText className="h-12 w-12 text-teal-400" />
            <Sparkles className="h-6 w-6 text-cyan-400 absolute -top-1 -right-1 animate-pulse" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">Complaint Generator</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-[#1a1a2e]/80 backdrop-blur-xl border-teal-500/30 shadow-2xl shadow-teal-500/20" data-testid="complaint-input-card">
            <CardHeader className="bg-gradient-to-r from-teal-900/20 to-cyan-900/20 border-b border-teal-500/20">
              <CardTitle className="text-2xl text-teal-400">Describe Your Issue</CardTitle>
              <CardDescription className="text-gray-300">
                Provide details about your legal complaint
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleGenerate} className="space-y-4">
                <Textarea
                  placeholder="Example: I want to file a complaint against a traffic police officer who issued an unfair challan without proper evidence..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-[300px] bg-[#0f0f1e] border-teal-500/30 text-gray-200 focus:border-teal-400 transition-all"
                  data-testid="complaint-description-input"
                />
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 shadow-lg shadow-teal-500/30 h-12"
                  disabled={loading || !description.trim()}
                  data-testid="generate-complaint-button"
                >
                  {loading ? (
                    <>
                      <span className="animate-pulse">Generating...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Generate Complaint
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1a2e]/80 backdrop-blur-xl border-teal-500/30 shadow-2xl shadow-teal-500/20" data-testid="complaint-output-card">
            <CardHeader className="bg-gradient-to-r from-teal-900/20 to-cyan-900/20 border-b border-teal-500/20">
              <CardTitle className="text-2xl text-teal-400">Generated Complaint</CardTitle>
              <CardDescription className="text-gray-300">
                Professional legal complaint draft
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {complaint ? (
                <div className="space-y-4">
                  <div className="p-5 bg-gradient-to-br from-[#0f0f1e] to-[#1a1a2e] rounded-xl border border-teal-500/20 min-h-[300px] max-h-[400px] overflow-y-auto shadow-inner">
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-teal-500/20">
                      <CheckCircle2 className="h-5 w-5 text-green-400" />
                      <span className="text-green-400 text-sm font-medium">Complaint Ready</span>
                    </div>
                    <p className="text-gray-200 whitespace-pre-wrap text-sm leading-relaxed" data-testid="complaint-text">
                      {complaint.complaint_text}
                    </p>
                  </div>
                  <Button
                    onClick={handleDownload}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg shadow-green-500/30 h-12"
                    data-testid="download-complaint-button"
                  >
                    <Download className="h-5 w-5 mr-2" />
                    Download Complaint
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[400px] text-gray-500">
                  <FileText className="h-20 w-20 text-gray-700 mb-4" />
                  <p className="text-center">Your generated complaint will appear here</p>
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
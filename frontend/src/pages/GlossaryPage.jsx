import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BookOpen, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const GlossaryPage = () => {
  const [glossary, setGlossary] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGlossary();
  }, []);

  const loadGlossary = async () => {
    try {
      const response = await axios.get(`${API}/glossary`);
      setGlossary(response.data);
    } catch (error) {
      console.error("Error loading glossary:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredGlossary = glossary.filter(
    (term) =>
      term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0f0f1e] pt-24 pb-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto max-w-4xl"
      >
        <div className="flex items-center gap-3 mb-8">
          <BookOpen className="h-10 w-10 text-teal-400" />
          <h1 className="text-4xl font-bold text-teal-400">Legal Glossary</h1>
        </div>

        <Card className="bg-[#1a1a2e]/60 backdrop-blur-lg border-teal-500/20 mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search legal terms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-[#0f0f1e] border-teal-500/30 text-gray-200"
                data-testid="glossary-search-input"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1a2e]/60 backdrop-blur-lg border-teal-500/20" data-testid="glossary-terms-card">
          <CardHeader>
            <CardTitle className="text-2xl text-teal-400">Terms & Definitions</CardTitle>
            <CardDescription className="text-gray-400">
              Essential legal terms from Indian Motor Vehicles Act
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-gray-500 text-center py-8">Loading...</p>
            ) : (
              <ScrollArea className="h-[600px] pr-4">
                <div className="space-y-4">
                  {filteredGlossary.map((term, index) => (
                    <motion.div
                      key={term.id || index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-4 bg-[#0f0f1e] rounded-lg border border-teal-500/20"
                      data-testid={`glossary-term-${index}`}
                    >
                      <h3 className="text-lg font-semibold text-teal-400 mb-2">{term.term}</h3>
                      <p className="text-gray-300 text-sm">{term.definition}</p>
                    </motion.div>
                  ))}
                  {filteredGlossary.length === 0 && (
                    <p className="text-gray-500 text-center py-8">No terms found</p>
                  )}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default GlossaryPage;
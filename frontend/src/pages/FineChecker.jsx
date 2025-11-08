import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Scale, Send, History, Wifi, WifiOff, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from 'react-toastify';
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const FineChecker = ({ user }) => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [offlineQueries, setOfflineQueries] = useState([]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    loadHistory();
    loadOfflineQueries();

    const handleOnline = () => {
      setIsOnline(true);
      toast.success("You are back online!");
    };
    const handleOffline = () => {
      setIsOnline(false);
      toast.warning("You are offline. Using cached responses.");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const loadHistory = async () => {
    try {
      const response = await axios.get(`${API}/queries/history?user_id=${user.id}&limit=10`);
      setHistory(response.data);
    } catch (error) {
      console.error("Error loading history:", error);
    }
  };

  const loadOfflineQueries = async () => {
    try {
      const response = await axios.get(`${API}/offline/queries`);
      setOfflineQueries(response.data);
      localStorage.setItem("offlineQueries", JSON.stringify(response.data));
    } catch (error) {
      console.error("Error loading offline queries:", error);
      const cached = localStorage.getItem("offlineQueries");
      if (cached) {
        setOfflineQueries(JSON.parse(cached));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      if (!isOnline) {
        const cached = offlineQueries.find((q) =>
          q.query.toLowerCase().includes(query.toLowerCase())
        );
        if (cached) {
          setHistory([cached, ...history]);
          toast.success("Answer retrieved from cache (offline mode)");
          setQuery("");
          setLoading(false);
          return;
        } else {
          toast.error("No cached answer found. Please connect to internet.");
          setLoading(false);
          return;
        }
      }

      const response = await axios.post(`${API}/query`, {
        query: query,
        user_id: user.id,
      });

      setHistory([response.data, ...history]);
      setQuery("");
      toast.success("Response received from AI!");
      loadOfflineQueries();
    } catch (error) {
      console.error("Error submitting query:", error);
      toast.error("Failed to get response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0f0f1e] pt-24 pb-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto max-w-5xl"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Scale className="h-12 w-12 text-teal-400" />
              <Sparkles className="h-6 w-6 text-cyan-400 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">Fine Checker</h1>
          </div>
          <div className="flex items-center gap-2 bg-[#1a1a2e]/70 px-4 py-2 rounded-full border border-teal-500/30" data-testid="connection-status">
            {isOnline ? (
              <>
                <Wifi className="h-5 w-5 text-green-400 animate-pulse" />
                <span className="text-green-400 text-sm font-medium">Online</span>
              </>
            ) : (
              <>
                <WifiOff className="h-5 w-5 text-orange-400" />
                <span className="text-orange-400 text-sm font-medium">Offline</span>
              </>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-[#1a1a2e]/80 backdrop-blur-xl border-teal-500/30 shadow-2xl shadow-teal-500/20" data-testid="query-card">
            <CardHeader className="bg-gradient-to-r from-teal-900/20 to-cyan-900/20 border-b border-teal-500/20">
              <CardTitle className="text-2xl text-teal-400">Ask Your Legal Question</CardTitle>
              <CardDescription className="text-gray-300">
                Get instant legal advice on Indian traffic laws
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <Textarea
                  placeholder="Example: Is helmet mandatory on highways? What's the fine for riding without helmet?"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="min-h-[200px] bg-[#0f0f1e] border-teal-500/30 text-gray-200 focus:border-teal-400 transition-all"
                  data-testid="query-input"
                />
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 shadow-lg shadow-teal-500/30 h-12"
                  disabled={loading || !query.trim()}
                  data-testid="query-submit-button"
                >
                  {loading ? (
                    "Processing..."
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Get Answer
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1a2e]/80 backdrop-blur-xl border-teal-500/30 shadow-2xl shadow-teal-500/20" data-testid="history-card">
            <CardHeader className="bg-gradient-to-r from-teal-900/20 to-cyan-900/20 border-b border-teal-500/20">
              <CardTitle className="text-2xl text-teal-400 flex items-center gap-2">
                <History className="h-6 w-6" />
                Query History
              </CardTitle>
              <CardDescription className="text-gray-300">
                Your recent legal queries
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <ScrollArea className="h-[400px] pr-4">
                {history.length === 0 ? (
                  <div className="text-center py-12">
                    <History className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-500">No queries yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {history.map((item, index) => (
                      <motion.div
                        key={item.id || index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 bg-gradient-to-br from-[#0f0f1e] to-[#1a1a2e] rounded-xl border border-teal-500/20 hover:border-teal-500/40 transition-all shadow-lg"
                        data-testid={`history-item-${index}`}
                      >
                        <p className="text-sm text-gray-300 mb-2 font-medium">{item.query}</p>
                        <p className="text-teal-300 text-sm whitespace-pre-wrap leading-relaxed">{item.response}</p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
};

export default FineChecker;
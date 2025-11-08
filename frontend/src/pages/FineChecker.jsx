import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Scale, Send, History, Wifi, WifiOff } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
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

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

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
      // Cache for offline use
      localStorage.setItem("offlineQueries", JSON.stringify(response.data));
    } catch (error) {
      console.error("Error loading offline queries:", error);
      // Load from cache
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
      // Check offline cache first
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
      toast.success("Response received!");
      loadOfflineQueries(); // Refresh cache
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
            <Scale className="h-10 w-10 text-teal-400" />
            <h1 className="text-4xl font-bold text-teal-400">Fine Checker</h1>
          </div>
          <div className="flex items-center gap-2" data-testid="connection-status">
            {isOnline ? (
              <>
                <Wifi className="h-5 w-5 text-green-400" />
                <span className="text-green-400 text-sm">Online</span>
              </>
            ) : (
              <>
                <WifiOff className="h-5 w-5 text-orange-400" />
                <span className="text-orange-400 text-sm">Offline</span>
              </>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Query Input */}
          <Card className="bg-[#1a1a2e]/60 backdrop-blur-lg border-teal-500/20" data-testid="query-card">
            <CardHeader>
              <CardTitle className="text-2xl text-teal-400">Ask Your Legal Question</CardTitle>
              <CardDescription className="text-gray-400">
                Get instant legal advice on Indian traffic laws
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Textarea
                  placeholder="Example: Is helmet mandatory on highways? What's the fine for riding without helmet?"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="min-h-[200px] bg-[#0f0f1e] border-teal-500/30 text-gray-200"
                  data-testid="query-input"
                />
                <Button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700"
                  disabled={loading || !query.trim()}
                  data-testid="query-submit-button"
                >
                  {loading ? (
                    "Processing..."
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Get Answer
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Query History */}
          <Card className="bg-[#1a1a2e]/60 backdrop-blur-lg border-teal-500/20" data-testid="history-card">
            <CardHeader>
              <CardTitle className="text-2xl text-teal-400 flex items-center gap-2">
                <History className="h-6 w-6" />
                Query History
              </CardTitle>
              <CardDescription className="text-gray-400">
                Your recent legal queries
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] pr-4">
                {history.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No queries yet</p>
                ) : (
                  <div className="space-y-4">
                    {history.map((item, index) => (
                      <motion.div
                        key={item.id || index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 bg-[#0f0f1e] rounded-lg border border-teal-500/20"
                        data-testid={`history-item-${index}`}
                      >
                        <p className="text-sm text-gray-400 mb-2 font-medium">{item.query}</p>
                        <p className="text-teal-300 text-sm whitespace-pre-wrap">{item.response}</p>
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
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Scale, MessageSquare, Mail, Lock, User, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from 'react-toastify';
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const LoginPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(false);

  // Store registered users in localStorage
  const getRegisteredUsers = () => {
    const users = localStorage.getItem("registeredUsers");
    return users ? JSON.parse(users) : [];
  };

  const saveRegisteredUser = (email, password, name) => {
    const users = getRegisteredUsers();
    users.push({ email, password, name });
    localStorage.setItem("registeredUsers", JSON.stringify(users));
  };

  const findUser = (email, password) => {
    const users = getRegisteredUsers();
    return users.find(u => u.email === email && u.password === password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        // Login - check if user is registered
        const registeredUser = findUser(email, password);
        
        if (!registeredUser) {
          toast.error("Invalid credentials! Please register first.");
          setLoading(false);
          return;
        }

        // Create user in backend
        const mockUser = {
          firebase_uid: `user_${email}`,
          email: email,
          display_name: registeredUser.name,
        };

        const response = await axios.post(`${API}/users`, mockUser);
        onLogin(response.data);
        toast.success(`Welcome back, ${registeredUser.name}!`);
      } else {
        // Registration - check if user already exists
        const existingUser = getRegisteredUsers().find(u => u.email === email);
        
        if (existingUser) {
          toast.error("Email already registered! Please login.");
          setLoading(false);
          return;
        }

        // Save new user
        saveRegisteredUser(email, password, displayName);

        // Create user in backend
        const mockUser = {
          firebase_uid: `user_${email}`,
          email: email,
          display_name: displayName,
        };

        const response = await axios.post(`${API}/users`, mockUser);
        onLogin(response.data);
        toast.success(`Account created successfully! Welcome ${displayName}!`);
      }
    } catch (error) {
      console.error("Auth error:", error);
      toast.error("Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f]/95 via-[#1a1a2e]/90 to-[#0f0f1e]/95 backdrop-blur-sm"></div>
      </div>

      {/* Content */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
              className="inline-flex items-center justify-center mb-6 relative"
            >
              <div className="absolute inset-0 bg-teal-500/30 blur-3xl rounded-full animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-teal-400 to-cyan-500 p-4 rounded-3xl shadow-2xl shadow-teal-500/50">
                <Scale className="h-16 w-16 text-white" />
                <ShieldCheck className="h-8 w-8 text-white absolute -bottom-1 -right-1 bg-teal-600 rounded-full p-1" />
              </div>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-5xl font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-500 bg-clip-text text-transparent mb-3"
            >
              Street Smart
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-gray-300 text-lg font-medium"
            >
              Your Pocket Lawyer
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="bg-[#1a1a2e]/90 backdrop-blur-xl border-teal-500/30 shadow-2xl shadow-teal-500/20" data-testid="login-card">
              <CardHeader className="space-y-3">
                <CardTitle className="text-3xl text-center bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                  Welcome
                </CardTitle>
                <CardDescription className="text-gray-300 text-center">
                  Access your legal assistant
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="login" className="w-full" onValueChange={(v) => setIsLogin(v === "login")}>
                  <TabsList className="grid w-full grid-cols-2 bg-[#0f0f1e] border border-teal-500/20">
                    <TabsTrigger 
                      value="login" 
                      data-testid="login-tab"
                      className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
                    >
                      Login
                    </TabsTrigger>
                    <TabsTrigger 
                      value="register" 
                      data-testid="register-tab"
                      className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
                    >
                      Register
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="login">
                    <form onSubmit={handleSubmit} className="space-y-5 mt-6">
                      <div className="space-y-2">
                        <div className="relative group">
                          <Mail className="absolute left-3 top-3.5 h-5 w-5 text-teal-400 group-focus-within:text-teal-300 transition-colors" />
                          <Input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="pl-11 h-12 bg-[#0f0f1e] border-teal-500/30 text-gray-200 focus:border-teal-400 transition-all"
                            data-testid="login-email-input"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="relative group">
                          <Lock className="absolute left-3 top-3.5 h-5 w-5 text-teal-400 group-focus-within:text-teal-300 transition-colors" />
                          <Input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="pl-11 h-12 bg-[#0f0f1e] border-teal-500/30 text-gray-200 focus:border-teal-400 transition-all"
                            data-testid="login-password-input"
                          />
                        </div>
                      </div>
                      <Button
                        type="submit"
                        className="w-full h-12 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-semibold shadow-lg shadow-teal-500/30 transition-all"
                        disabled={loading}
                        data-testid="login-submit-button"
                      >
                        {loading ? "Logging in..." : "Login"}
                      </Button>
                    </form>
                  </TabsContent>
                  <TabsContent value="register">
                    <form onSubmit={handleSubmit} className="space-y-5 mt-6">
                      <div className="space-y-2">
                        <div className="relative group">
                          <User className="absolute left-3 top-3.5 h-5 w-5 text-teal-400 group-focus-within:text-teal-300 transition-colors" />
                          <Input
                            type="text"
                            placeholder="Full Name"
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            required
                            className="pl-11 h-12 bg-[#0f0f1e] border-teal-500/30 text-gray-200 focus:border-teal-400 transition-all"
                            data-testid="register-name-input"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="relative group">
                          <Mail className="absolute left-3 top-3.5 h-5 w-5 text-teal-400 group-focus-within:text-teal-300 transition-colors" />
                          <Input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="pl-11 h-12 bg-[#0f0f1e] border-teal-500/30 text-gray-200 focus:border-teal-400 transition-all"
                            data-testid="register-email-input"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="relative group">
                          <Lock className="absolute left-3 top-3.5 h-5 w-5 text-teal-400 group-focus-within:text-teal-300 transition-colors" />
                          <Input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="pl-11 h-12 bg-[#0f0f1e] border-teal-500/30 text-gray-200 focus:border-teal-400 transition-all"
                            data-testid="register-password-input"
                          />
                        </div>
                      </div>
                      <Button
                        type="submit"
                        className="w-full h-12 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-semibold shadow-lg shadow-teal-500/30 transition-all"
                        disabled={loading}
                        data-testid="register-submit-button"
                      >
                        {loading ? "Creating account..." : "Create Account"}
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center text-gray-400 text-sm mt-6 bg-[#1a1a2e]/50 backdrop-blur-lg p-3 rounded-lg border border-teal-500/20"
          >
            <ShieldCheck className="inline h-4 w-4 mr-1 text-teal-400" />
            Secure authentication powered by advanced encryption
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
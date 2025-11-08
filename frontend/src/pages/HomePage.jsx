import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Scale, FileText, MessageSquare, BookOpen, Shield, Gavel, Sparkles, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const HomePage = ({ user }) => {
  const features = [
    {
      title: "AI Legal Chat",
      description: "Real-time conversation with AI lawyer for instant guidance",
      icon: MessageSquare,
      link: "/chatbot",
      color: "from-teal-500 to-cyan-500",
      badge: "New",
    },
    {
      title: "Fine Checker",
      description: "Check traffic violations and get instant legal advice",
      icon: Scale,
      link: "/fine-checker",
      color: "from-blue-500 to-teal-500",
    },
    {
      title: "Complaint Generator",
      description: "Generate professional legal complaint drafts",
      icon: FileText,
      link: "/complaint",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Legal Glossary",
      description: "Understand legal terms and Motor Vehicles Act sections",
      icon: BookOpen,
      link: "/glossary",
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0f0f1e] pt-24 pb-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto"
      >
        {/* Hero Section */}
        <div className="text-center mb-16" data-testid="home-hero">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
            className="inline-flex items-center justify-center mb-6 relative"
          >
            <div className="absolute inset-0 bg-teal-500/20 blur-3xl rounded-full"></div>
            <div className="relative">
              <Shield className="h-24 w-24 text-teal-400" />
              <Sparkles className="h-12 w-12 text-teal-300 absolute -top-2 -right-2 animate-pulse" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-500 bg-clip-text text-transparent mb-4"
          >
            Welcome, {user?.display_name || user?.email?.split('@')[0]}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Your AI-powered legal assistant for Indian traffic laws and Motor Vehicles Act.
            Get instant answers, generate complaints, and stay legally informed.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              >
                <Link to={feature.link}>
                  <Card
                    className="bg-[#1a1a2e]/70 backdrop-blur-lg border-teal-500/30 hover:border-teal-500/60 hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300 cursor-pointer h-full group hover:-translate-y-2"
                    data-testid={`feature-card-${feature.title.toLowerCase().replace(' ', '-')}`}
                  >
                    <CardHeader>
                      <div className="relative">
                        {feature.badge && (
                          <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-teal-500 to-cyan-500">
                            {feature.badge}
                          </Badge>
                        )}
                        <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${feature.color} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="h-full w-full text-white" />
                        </div>
                      </div>
                      <CardTitle className="text-xl text-teal-400 group-hover:text-teal-300 transition-colors">
                        {feature.title}
                      </CardTitle>
                      <CardDescription className="text-gray-400 text-sm leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 shadow-lg">
                        Get Started
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="grid md:grid-cols-3 gap-6"
        >
          <Card className="bg-[#1a1a2e]/70 backdrop-blur-lg border-teal-500/30 shadow-xl">
            <CardHeader>
              <Zap className="h-8 w-8 text-teal-400 mb-2" />
              <CardTitle className="text-xl text-teal-400">Instant Responses</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 text-sm leading-relaxed">
                Get AI-powered legal advice in seconds with professional lawyer-style formatting and relevant legal sections.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1a2e]/70 backdrop-blur-lg border-teal-500/30 shadow-xl">
            <CardHeader>
              <Shield className="h-8 w-8 text-teal-400 mb-2" />
              <CardTitle className="text-xl text-teal-400">Offline Support</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 text-sm leading-relaxed">
                Access top 50 cached queries offline. Your legal assistant works even without internet connection.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1a2e]/70 backdrop-blur-lg border-teal-500/30 shadow-xl">
            <CardHeader>
              <Gavel className="h-8 w-8 text-teal-400 mb-2" />
              <CardTitle className="text-xl text-teal-400">Professional Drafts</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 text-sm leading-relaxed">
                Generate formal legal complaints following Indian legal format with proper structure and language.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HomePage;
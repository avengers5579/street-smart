import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Scale, FileText, MessageSquare, BookOpen, Shield, Gavel } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const HomePage = ({ user }) => {
  const features = [
    {
      title: "Fine Checker",
      description: "Check traffic violations and get instant legal advice",
      icon: Scale,
      link: "/fine-checker",
      color: "teal",
    },
    {
      title: "Complaint Generator",
      description: "Generate professional legal complaint drafts",
      icon: FileText,
      link: "/complaint",
      color: "blue",
    },
    {
      title: "Legal Glossary",
      description: "Understand legal terms and Motor Vehicles Act sections",
      icon: BookOpen,
      link: "/glossary",
      color: "purple",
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
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center justify-center mb-6"
          >
            <div className="relative">
              <Shield className="h-20 w-20 text-teal-400" />
              <Gavel className="h-10 w-10 text-teal-300 absolute -bottom-2 -right-2" />
            </div>
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold text-teal-400 mb-4">
            Welcome, {user?.display_name || user?.email?.split('@')[0]}
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Your AI-powered legal assistant for Indian traffic laws and Motor Vehicles Act
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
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
                    className="bg-[#1a1a2e]/60 backdrop-blur-lg border-teal-500/20 hover:border-teal-500/50 hover:shadow-lg hover:shadow-teal-500/20 transition-all cursor-pointer h-full"
                    data-testid={`feature-card-${feature.title.toLowerCase().replace(' ', '-')}`}
                  >
                    <CardHeader>
                      <Icon className={`h-12 w-12 text-${feature.color}-400 mb-4`} />
                      <CardTitle className="text-2xl text-teal-400">{feature.title}</CardTitle>
                      <CardDescription className="text-gray-400">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full bg-teal-600 hover:bg-teal-700">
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
          className="text-center"
        >
          <Card className="bg-[#1a1a2e]/60 backdrop-blur-lg border-teal-500/20 max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-teal-400 flex items-center justify-center gap-2">
                <MessageSquare className="h-6 w-6" />
                AI-Powered Legal Assistance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400 leading-relaxed">
                Street Smart uses advanced AI to provide instant, professional legal advice on Indian
                traffic laws. Get concise answers in lawyer-style format, generate complaint drafts,
                and access legal terms offline. Your pocket lawyer, available 24/7.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HomePage;
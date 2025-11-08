import React from "react";
import { motion } from "framer-motion";
import { Info, Scale, MessageSquare, Shield, Zap, BookOpen } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const AboutPage = () => {
  const features = [
    {
      icon: Scale,
      title: "AI-Powered Legal Advice",
      description: "Get instant, professional legal advice on Indian traffic laws powered by advanced AI.",
    },
    {
      icon: Zap,
      title: "Instant Responses",
      description: "Receive lawyer-style answers in seconds with relevant legal sections and explanations.",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Glossary",
      description: "Access legal terms and Motor Vehicles Act sections anytime, anywhere.",
    },
    {
      icon: Shield,
      title: "Offline Support",
      description: "Top 50 queries cached for offline access - legal help even without internet.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0f0f1e] pt-24 pb-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto max-w-5xl"
      >
        <div className="flex items-center gap-3 mb-8">
          <Info className="h-10 w-10 text-teal-400" />
          <h1 className="text-4xl font-bold text-teal-400">About Street Smart</h1>
        </div>

        {/* Hero Section */}
        <Card className="bg-[#1a1a2e]/60 backdrop-blur-lg border-teal-500/20 mb-8">
          <CardHeader>
            <div className="flex items-center justify-center mb-4">
              <div className="relative">
                <Shield className="h-16 w-16 text-teal-400" />
                <MessageSquare className="h-8 w-8 text-teal-300 absolute -bottom-2 -right-2" />
              </div>
            </div>
            <CardTitle className="text-3xl text-teal-400 text-center">Your Pocket Lawyer</CardTitle>
            <CardDescription className="text-gray-400 text-center text-lg">
              AI-powered legal assistant for Indian Motor Vehicles Act and traffic laws
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 leading-relaxed text-center">
              Street Smart is your personal legal assistant, designed to help you navigate the
              complexities of Indian traffic laws. Whether you need to check traffic violations,
              understand legal terms, or generate professional complaint drafts, we've got you
              covered with AI-powered precision and professional expertise.
            </p>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              >
                <Card className="bg-[#1a1a2e]/60 backdrop-blur-lg border-teal-500/20 h-full">
                  <CardHeader>
                    <Icon className="h-10 w-10 text-teal-400 mb-2" />
                    <CardTitle className="text-xl text-teal-400">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Tech Stack */}
        <Card className="bg-[#1a1a2e]/60 backdrop-blur-lg border-teal-500/20">
          <CardHeader>
            <CardTitle className="text-2xl text-teal-400">Built With Modern Technology</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-gray-300">
              <div>
                <h4 className="font-semibold text-teal-400 mb-2">Frontend</h4>
                <ul className="text-sm space-y-1">
                  <li>• React 19</li>
                  <li>• Tailwind CSS</li>
                  <li>• Framer Motion</li>
                  <li>• Shadcn UI</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-teal-400 mb-2">Backend</h4>
                <ul className="text-sm space-y-1">
                  <li>• FastAPI</li>
                  <li>• MongoDB</li>
                  <li>• Firebase Auth</li>
                  <li>• Python 3.11</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-teal-400 mb-2">AI</h4>
                <ul className="text-sm space-y-1">
                  <li>• OpenAI GPT-4o</li>
                  <li>• Emergent LLM</li>
                  <li>• Smart Caching</li>
                  <li>• Offline Support</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default AboutPage;
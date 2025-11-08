import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Scale, Home, FileText, MessageSquare, BookOpen, Info, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = ({ onLogout }) => {
  const location = useLocation();

  const navItems = [
    { path: "/home", label: "Home", icon: Home },
    { path: "/fine-checker", label: "Fine Checker", icon: Scale },
    { path: "/complaint", label: "Complaint", icon: FileText },
    { path: "/glossary", label: "Glossary", icon: BookOpen },
    { path: "/about", label: "About", icon: Info },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f1e]/80 backdrop-blur-xl border-b border-teal-500/20"
      data-testid="navbar"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/home" className="flex items-center gap-2" data-testid="navbar-logo">
          <div className="relative">
            <Scale className="h-8 w-8 text-teal-400" />
            <MessageSquare className="h-4 w-4 text-teal-300 absolute -top-1 -right-1" />
          </div>
          <span className="text-xl font-bold text-teal-400">Street Smart</span>
        </Link>

        <div className="flex items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={`${
                    isActive
                      ? "bg-teal-600 hover:bg-teal-700 text-white"
                      : "text-gray-300 hover:text-teal-400 hover:bg-teal-900/20"
                  }`}
                  data-testid={`nav-${item.label.toLowerCase().replace(' ', '-')}`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
          <Button
            variant="ghost"
            onClick={onLogout}
            className="text-gray-300 hover:text-red-400 hover:bg-red-900/20"
            data-testid="nav-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
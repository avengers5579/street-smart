import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Settings, User, Bell, Lock, Palette, LogOut, Save, Shield, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from 'react-toastify';

const SettingsPage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState(user?.display_name || user?.email?.split('@')[0] || "");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const handleSaveProfile = () => {
    const updatedUser = { ...user, display_name: displayName };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    toast.success("Profile updated successfully!", {
      icon: <CheckCircle2 className="text-green-500" />
    });
  };

  const handleLogout = () => {
    onLogout();
    navigate("/login");
    toast.info("Logged out successfully!");
  };

  const userInitials = (user?.display_name || user?.email || "U").substring(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0f0f1e] pt-24 pb-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto max-w-4xl"
      >
        <div className="flex items-center gap-3 mb-8">
          <Settings className="h-12 w-12 text-teal-400" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">Settings</h1>
        </div>

        <div className="grid gap-6">
          <Card className="bg-[#1a1a2e]/80 backdrop-blur-xl border-teal-500/30 shadow-2xl shadow-teal-500/20" data-testid="profile-settings-card">
            <CardHeader className="bg-gradient-to-r from-teal-900/20 to-cyan-900/20 border-b border-teal-500/20">
              <CardTitle className="text-2xl text-teal-400 flex items-center gap-2">
                <User className="h-6 w-6" />
                Profile Settings
              </CardTitle>
              <CardDescription className="text-gray-300">
                Manage your personal information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24 bg-gradient-to-br from-teal-600 to-cyan-600 text-white text-3xl font-bold shadow-xl shadow-teal-500/30">
                  <AvatarFallback className="bg-transparent">{userInitials}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-200">{user?.display_name || user?.email?.split('@')[0]}</h3>
                  <p className="text-sm text-gray-400">{user?.email}</p>
                </div>
              </div>
              
              <Separator className="bg-teal-500/20" />
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName" className="text-gray-300">Display Name</Label>
                  <Input
                    id="displayName"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="bg-[#0f0f1e] border-teal-500/30 text-gray-200 h-12 focus:border-teal-400 transition-all"
                    data-testid="display-name-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-300">Email</Label>
                  <Input
                    id="email"
                    value={user?.email}
                    disabled
                    className="bg-[#0f0f1e]/50 border-teal-500/20 text-gray-400 h-12"
                  />
                </div>
              </div>
              
              <Button
                onClick={handleSaveProfile}
                className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 h-12 shadow-lg shadow-teal-500/30"
                data-testid="save-profile-button"
              >
                <Save className="h-5 w-5 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1a2e]/80 backdrop-blur-xl border-teal-500/30 shadow-2xl shadow-teal-500/20">
            <CardHeader className="bg-gradient-to-r from-teal-900/20 to-cyan-900/20 border-b border-teal-500/20">
              <CardTitle className="text-2xl text-teal-400 flex items-center gap-2">
                <Bell className="h-6 w-6" />
                Notifications
              </CardTitle>
              <CardDescription className="text-gray-300">
                Configure how you receive updates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="flex items-center justify-between p-4 bg-[#0f0f1e]/50 rounded-lg border border-teal-500/20">
                <div className="space-y-1">
                  <Label className="text-gray-200 font-medium">Email Notifications</Label>
                  <p className="text-sm text-gray-400">Receive updates via email</p>
                </div>
                <Switch
                  checked={emailNotifications}
                  onCheckedChange={(checked) => {
                    setEmailNotifications(checked);
                    toast.info(checked ? "Email notifications enabled" : "Email notifications disabled");
                  }}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-[#0f0f1e]/50 rounded-lg border border-teal-500/20">
                <div className="space-y-1">
                  <Label className="text-gray-200 font-medium">Query Reminders</Label>
                  <p className="text-sm text-gray-400">Get reminded about saved queries</p>
                </div>
                <Switch className="data-[state=checked]:bg-teal-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1a2e]/80 backdrop-blur-xl border-teal-500/30 shadow-2xl shadow-teal-500/20">
            <CardHeader className="bg-gradient-to-r from-teal-900/20 to-cyan-900/20 border-b border-teal-500/20">
              <CardTitle className="text-2xl text-teal-400 flex items-center gap-2">
                <Palette className="h-6 w-6" />
                Appearance
              </CardTitle>
              <CardDescription className="text-gray-300">
                Customize the look and feel
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="flex items-center justify-between p-4 bg-[#0f0f1e]/50 rounded-lg border border-teal-500/20">
                <div className="space-y-1">
                  <Label className="text-gray-200 font-medium">Dark Mode</Label>
                  <p className="text-sm text-gray-400">Use dark theme (recommended)</p>
                </div>
                <Switch
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1a1a2e]/80 backdrop-blur-xl border-teal-500/30 shadow-2xl shadow-teal-500/20">
            <CardHeader className="bg-gradient-to-r from-teal-900/20 to-cyan-900/20 border-b border-teal-500/20">
              <CardTitle className="text-2xl text-teal-400 flex items-center gap-2">
                <Lock className="h-6 w-6" />
                Security
              </CardTitle>
              <CardDescription className="text-gray-300">
                Manage your account security
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <Button variant="outline" className="w-full border-teal-500/30 text-gray-300 hover:bg-teal-900/20 h-12 transition-all">
                <Shield className="h-5 w-5 mr-2" />
                Change Password
              </Button>
              <Button variant="outline" className="w-full border-teal-500/30 text-gray-300 hover:bg-teal-900/20 h-12 transition-all">
                <Shield className="h-5 w-5 mr-2" />
                Two-Factor Authentication
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-900/20 to-red-800/20 backdrop-blur-xl border-red-500/30 shadow-2xl shadow-red-500/20">
            <CardContent className="pt-6">
              <Button
                onClick={handleLogout}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 h-12 shadow-lg shadow-red-500/30"
                data-testid="logout-button"
              >
                <LogOut className="h-5 w-5 mr-2" />
                Logout
              </Button>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
};

export default SettingsPage;
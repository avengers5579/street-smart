import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Settings, User, Bell, Lock, Palette, LogOut, Save } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";

const SettingsPage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState(user?.display_name || user?.email?.split('@')[0] || "");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const handleSaveProfile = () => {
    // Update user profile
    const updatedUser = { ...user, display_name: displayName };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    toast.success("Profile updated successfully!");
  };

  const handleLogout = () => {
    onLogout();
    navigate("/login");
    toast.success("Logged out successfully!");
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
          <Settings className="h-10 w-10 text-teal-400" />
          <h1 className="text-4xl font-bold text-teal-400">Settings</h1>
        </div>

        <div className="grid gap-6">
          {/* Profile Settings */}
          <Card className="bg-[#1a1a2e]/70 backdrop-blur-lg border-teal-500/30 shadow-xl" data-testid="profile-settings-card">
            <CardHeader>
              <CardTitle className="text-2xl text-teal-400 flex items-center gap-2">
                <User className="h-6 w-6" />
                Profile Settings
              </CardTitle>
              <CardDescription className="text-gray-400">
                Manage your personal information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar className="h-20 w-20 bg-teal-600 text-white text-2xl font-bold">
                  <AvatarFallback>{userInitials}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-200">{user?.display_name || user?.email?.split('@')[0]}</h3>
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
                    className="bg-[#0f0f1e] border-teal-500/30 text-gray-200"
                    data-testid="display-name-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-300">Email</Label>
                  <Input
                    id="email"
                    value={user?.email}
                    disabled
                    className="bg-[#0f0f1e]/50 border-teal-500/20 text-gray-400"
                  />
                </div>
              </div>
              
              <Button
                onClick={handleSaveProfile}
                className="w-full bg-teal-600 hover:bg-teal-700"
                data-testid="save-profile-button"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="bg-[#1a1a2e]/70 backdrop-blur-lg border-teal-500/30 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl text-teal-400 flex items-center gap-2">
                <Bell className="h-6 w-6" />
                Notifications
              </CardTitle>
              <CardDescription className="text-gray-400">
                Configure how you receive updates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-gray-300">Email Notifications</Label>
                  <p className="text-sm text-gray-400">Receive updates via email</p>
                </div>
                <Switch
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
              <Separator className="bg-teal-500/20" />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-gray-300">Query Reminders</Label>
                  <p className="text-sm text-gray-400">Get reminded about saved queries</p>
                </div>
                <Switch className="data-[state=checked]:bg-teal-600" />
              </div>
            </CardContent>
          </Card>

          {/* Appearance */}
          <Card className="bg-[#1a1a2e]/70 backdrop-blur-lg border-teal-500/30 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl text-teal-400 flex items-center gap-2">
                <Palette className="h-6 w-6" />
                Appearance
              </CardTitle>
              <CardDescription className="text-gray-400">
                Customize the look and feel
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-gray-300">Dark Mode</Label>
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

          {/* Security */}
          <Card className="bg-[#1a1a2e]/70 backdrop-blur-lg border-teal-500/30 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl text-teal-400 flex items-center gap-2">
                <Lock className="h-6 w-6" />
                Security
              </CardTitle>
              <CardDescription className="text-gray-400">
                Manage your account security
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full border-teal-500/30 text-gray-300 hover:bg-teal-900/20">
                Change Password
              </Button>
              <Button variant="outline" className="w-full border-teal-500/30 text-gray-300 hover:bg-teal-900/20">
                Two-Factor Authentication
              </Button>
            </CardContent>
          </Card>

          {/* Logout */}
          <Card className="bg-[#1a1a2e]/70 backdrop-blur-lg border-red-500/30 shadow-xl">
            <CardContent className="pt-6">
              <Button
                onClick={handleLogout}
                variant="destructive"
                className="w-full bg-red-600 hover:bg-red-700"
                data-testid="logout-button"
              >
                <LogOut className="h-4 w-4 mr-2" />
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
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Settings as SettingsIcon, Bell, Moon, Shield } from "lucide-react";

export default function Settings() {
  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground text-base">Customize your MindfulAI experience. Manage notifications, privacy settings, appearance preferences, and account options to make the app work best for you.</p>
        </div>

        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
            <CardDescription>Control how you receive updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Daily Check-in Reminders</Label>
                <p className="text-sm text-muted-foreground mt-1">Get reminded to log your mood daily</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Chat Notifications</Label>
                <p className="text-sm text-muted-foreground mt-1">Receive updates about your conversations</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Moon className="w-5 h-5" />
              Appearance
            </CardTitle>
            <CardDescription>Customize how MindfulAI looks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Dark Mode</Label>
                <p className="text-sm text-muted-foreground mt-1">Use a darker theme for easier on-the-eyes experience</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Privacy & Security
            </CardTitle>
            <CardDescription>Manage your privacy settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Data Analytics</Label>
                <p className="text-sm text-muted-foreground mt-1">Help us improve by sharing anonymous usage data</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Button variant="outline" className="w-full text-destructive hover:text-destructive">
              Delete Account
            </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-secondary/20">
          <CardHeader>
            <CardTitle className="text-base">About MindfulAI</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>Version 1.0.0</p>
            <p>© 2025 MindfulAI Inc. All rights reserved.</p>
            <p className="pt-2">Made with care for your mental wellness.</p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

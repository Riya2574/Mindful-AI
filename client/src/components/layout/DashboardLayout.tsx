import { useState } from "react";
import { useLocation } from "wouter";
import { 
  LayoutDashboard, 
  MessageSquare, 
  LineChart, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  User,
  Brain,
  Gamepad2,
  Leaf
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/lib/auth";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  const navItems = [
    { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
    { icon: MessageSquare, label: "AI Chat", path: "/chat" },
    { icon: LineChart, label: "Mood Tracker", path: "/mood" },
    { icon: Gamepad2, label: "Games", path: "/games" },
    { icon: Leaf, label: "Yoga", path: "/yoga" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-card/50 backdrop-blur-xl h-screen sticky top-0">
        <div className="p-6 border-b border-border/50 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
            <Brain className="w-5 h-5" />
          </div>
          <span className="font-heading font-bold text-xl">MindfulAI</span>
        </div>

        <div className="flex-1 py-6 px-4 space-y-2">
          {navItems.map((item) => (
            <Button 
              key={item.path}
              variant={location === item.path ? "secondary" : "ghost"} 
              className={`w-full justify-start gap-3 ${location === item.path ? 'font-semibold' : 'text-muted-foreground'}`}
              onClick={() => setLocation(item.path)}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Button>
          ))}
        </div>

        <div className="p-4 border-t border-border/50">
          <div className="flex items-center gap-3 mb-4 px-2">
            <Avatar className="w-8 h-8">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>ME</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate">User Account</p>
              <p className="text-xs text-muted-foreground truncate">user@example.com</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm lg:hidden" onClick={() => setIsMobileOpen(false)} />
      )}

      {/* Mobile Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 lg:hidden ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex items-center justify-between border-b border-border/50">
          <span className="font-heading font-bold text-xl">MindfulAI</span>
          <Button variant="ghost" size="icon" onClick={() => setIsMobileOpen(false)}>
            <X className="w-5 h-5" />
          </Button>
        </div>
        <div className="p-4 space-y-2">
          {navItems.map((item) => (
            <Button 
              key={item.path}
              variant={location === item.path ? "secondary" : "ghost"} 
              className="w-full justify-start gap-3"
              onClick={() => { setIsMobileOpen(false); setLocation(item.path); }}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Button>
          ))}
          <Button 
            variant="outline" 
            className="w-full justify-start gap-3 mt-8 text-destructive border-destructive/20"
            onClick={() => { setIsMobileOpen(false); handleLogout(); }}
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <header className="h-16 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-40 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsMobileOpen(true)}>
              <Menu className="w-5 h-5" />
            </Button>
            <h1 className="font-heading font-semibold text-lg capitalize">
              {navItems.find(i => i.path === location)?.label || "Dashboard"}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-full">
               <Settings className="w-5 h-5 text-muted-foreground" />
            </Button>
          </div>
        </header>
        <div className="p-4 lg:p-8 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

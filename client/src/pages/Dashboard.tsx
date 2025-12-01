import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useLocation } from "wouter";
import { Smile, TrendingUp, Calendar, Clock, Wind, Brain, Heart, Zap, Leaf, MessageSquare, LineChart, Check } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useState } from "react";

const mockMoodData = [
  { day: "Mon", mood: 6 },
  { day: "Tue", mood: 5 },
  { day: "Wed", mood: 8 },
  { day: "Thu", mood: 7 },
  { day: "Fri", mood: 4 },
  { day: "Sat", mood: 9 },
  { day: "Sun", mood: 8 },
];

const games = [
  { id: 1, title: "Breathing", icon: Wind, color: "bg-blue-100 text-blue-600", duration: "5 min" },
  { id: 2, title: "Mindfulness", icon: Brain, color: "bg-purple-100 text-purple-600", duration: "10 min" },
  { id: 3, title: "Gratitude", icon: Heart, color: "bg-pink-100 text-pink-600", duration: "5 min" },
  { id: 4, title: "Energy Boost", icon: Zap, color: "bg-yellow-100 text-yellow-600", duration: "3 min" },
];

const yogaRoutines = [
  { id: 1, title: "Morning Energizer", time: "15 min", level: "Beginner" },
  { id: 2, title: "Evening Unwind", time: "20 min", level: "Beginner" },
  { id: 3, title: "Stress Relief", time: "25 min", level: "Intermediate" },
  { id: 4, title: "Strength Flow", time: "30 min", level: "Intermediate" },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [moodLevel, setMoodLevel] = useState([7]);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Welcome to MindfulAI</h1>
          <p className="text-muted-foreground text-lg">Your all-in-one mental wellness hub. Chat, track, play, breathe, and grow.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Smile className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Mood</p>
                <p className="text-2xl font-bold">Good</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Weekly Avg</p>
                <p className="text-2xl font-bold">7.4</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Streak</p>
                <p className="text-2xl font-bold">5 Days</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Mindful Mins</p>
                <p className="text-2xl font-bold">45</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Mood & Chat */}
          <div className="lg:col-span-2 space-y-6">
            {/* Mood Tracker */}
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChart className="w-5 h-5" />
                  Mood Trends
                </CardTitle>
                <CardDescription>Your emotional journey this week</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockMoodData}>
                      <defs>
                        <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                      <YAxis hide domain={[0, 10]} />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: 'none' }} />
                      <Area type="monotone" dataKey="mood" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorMood)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Quick Mood Check-in */}
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Quick Check-in</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  <div className="text-4xl">
                    {moodLevel[0] < 4 ? "😔" : moodLevel[0] < 7 ? "😐" : "😊"}
                  </div>
                </div>
                <Slider value={moodLevel} max={10} step={1} onValueChange={setMoodLevel} className="py-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Bad</span>
                  <span>Okay</span>
                  <span>Great</span>
                </div>
                <Button className="w-full" size="sm">Save Mood</Button>
              </CardContent>
            </Card>

            {/* Games */}
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  🎮 Mental Wellness Games
                </CardTitle>
                <CardDescription>Quick games to boost your mood (3-10 minutes)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {games.map((game) => {
                    const Icon = game.icon;
                    return (
                      <Button
                        key={game.id}
                        variant="outline"
                        className="h-auto flex-col gap-2 p-3"
                        onClick={() => setLocation("/games")}
                      >
                        <div className={`w-10 h-10 rounded-lg ${game.color} flex items-center justify-center`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-medium text-center">{game.title}</span>
                        <span className="text-xs text-muted-foreground">{game.duration}</span>
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Yoga */}
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  🧘 Yoga Routines
                </CardTitle>
                <CardDescription>Guided sessions for relaxation & strength (15-30 minutes)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {yogaRoutines.map((routine) => (
                    <Button
                      key={routine.id}
                      variant="outline"
                      className="h-auto flex-col gap-1 p-3 text-left items-start"
                      onClick={() => setLocation("/yoga")}
                    >
                      <span className="font-medium text-sm">{routine.title}</span>
                      <div className="flex gap-2 text-xs text-muted-foreground w-full">
                        <span className="px-2 py-0.5 bg-primary/10 rounded">⏱️ {routine.time}</span>
                        <span className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/20 rounded">{routine.level}</span>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Chat & Tips */}
          <div className="space-y-6">
            {/* Chat Quick Access */}
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Talk to AI
                </CardTitle>
                <CardDescription>24/7 therapy support</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  <div className="p-3 bg-secondary/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">AI Assistant</p>
                    <p className="text-sm">How can I help you today?</p>
                  </div>
                </div>
                <Button className="w-full" onClick={() => setLocation("/chat")}>
                  Start Chat
                </Button>
              </CardContent>
            </Card>

            {/* Daily Affirmation */}
            <Card className="bg-gradient-to-br from-primary/10 to-purple-500/10 border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">Daily Affirmation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm italic text-foreground">
                  "You are stronger than you think. Every moment you choose to care for yourself is a victory."
                </p>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" onClick={() => setLocation("/mood")}>
                  📊 Full Mood Tracker
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setLocation("/chat")}>
                  💬 Chat History
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setLocation("/settings")}>
                  ⚙️ Settings
                </Button>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="bg-secondary/30 border-none">
              <CardHeader>
                <CardTitle className="text-lg">Achievements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 p-2 bg-background rounded-lg">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">5-Day Streak</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-background rounded-lg opacity-50">
                  <span className="text-lg">🏆</span>
                  <span className="text-sm">10 Games Completed</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Smile, TrendingUp, Calendar, Clock } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const mockData = [
  { day: "Mon", mood: 6 },
  { day: "Tue", mood: 5 },
  { day: "Wed", mood: 8 },
  { day: "Thu", mood: 7 },
  { day: "Fri", mood: 4 },
  { day: "Sat", mood: 9 },
  { day: "Sun", mood: 8 },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-heading font-bold text-foreground">Welcome to Your Dashboard</h2>
            <p className="text-muted-foreground text-base">Your personal mental health companion. Track your mood, chat with your AI therapist, practice yoga, and explore wellness games—all in one place.</p>
          </div>
          <Button className="rounded-full shadow-md shadow-primary/20">
             Start Daily Check-in
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20 shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Smile className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Current Mood</p>
                <p className="text-2xl font-bold">Good</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center text-purple-600">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Weekly Avg</p>
                <p className="text-2xl font-bold">7.4</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center text-orange-600">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Streak</p>
                <p className="text-2xl font-bold">5 Days</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center text-blue-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Mindful Mins</p>
                <p className="text-2xl font-bold">45</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Mood History</CardTitle>
                <CardDescription>Your emotional trends over the last 7 days.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockData}>
                      <defs>
                        <linearGradient id="colorMoodDash" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis 
                        dataKey="day" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      />
                      <YAxis hide domain={[0, 10]} />
                      <Tooltip 
                        contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))', 
                            borderRadius: '8px', 
                            border: '1px solid hsl(var(--border))', 
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="mood"
                        stroke="hsl(var(--primary))"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorMoodDash)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-4">
              <Card className="bg-secondary/30 border-none">
                <CardHeader>
                   <CardTitle className="text-lg">Suggested for You</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                   <div className="flex items-center gap-3 p-3 bg-background rounded-xl shadow-sm cursor-pointer hover:bg-primary/5 transition-colors">
                      <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center">
                         <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>
                      </div>
                      <div>
                        <p className="font-medium text-sm">5-min Breathing</p>
                        <p className="text-xs text-muted-foreground">Reduce anxiety</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-3 p-3 bg-background rounded-xl shadow-sm cursor-pointer hover:bg-primary/5 transition-colors">
                      <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                         <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Journaling</p>
                        <p className="text-xs text-muted-foreground">Reflect on your day</p>
                      </div>
                   </div>
                </CardContent>
              </Card>
              <Card className="bg-primary/5 border-none">
                 <CardHeader>
                   <CardTitle className="text-lg">Daily Tip</CardTitle>
                 </CardHeader>
                 <CardContent>
                    <p className="text-sm text-muted-foreground italic">"Feelings are something you have; not something you are."</p>
                    <p className="text-xs text-foreground font-bold mt-2">— Shannon L. Alder</p>
                 </CardContent>
              </Card>
            </div>
          </div>

          {/* Recent Chat Section */}
          <div className="space-y-6">
             <Card className="h-full border-none shadow-md flex flex-col">
               <CardHeader>
                 <CardTitle>Recent Conversations</CardTitle>
               </CardHeader>
               <CardContent className="flex-1">
                 <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                       <div key={i} className="p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer">
                          <p className="text-xs text-muted-foreground mb-1">Today, 2:30 PM</p>
                          <p className="font-medium text-sm text-foreground line-clamp-2">I was feeling a bit overwhelmed by the upcoming deadline at work...</p>
                       </div>
                    ))}
                 </div>
               </CardContent>
               <CardFooter>
                  <Button className="w-full" variant="outline">View All History</Button>
               </CardFooter>
             </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

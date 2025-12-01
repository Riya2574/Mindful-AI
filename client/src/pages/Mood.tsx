import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Smile, Meh, Frown, CloudRain, Sun, Cloud } from "lucide-react";
import { useState } from "react";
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

export default function MoodPage() {
  const [moodLevel, setMoodLevel] = useState([5]);

  const getMoodIcon = (val: number) => {
    if (val < 4) return <Frown className="w-12 h-12 text-orange-500" />;
    if (val < 7) return <Meh className="w-12 h-12 text-yellow-500" />;
    return <Smile className="w-12 h-12 text-green-500" />;
  };

  return (
    <DashboardLayout>
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Entry Form */}
        <div className="lg:col-span-1 space-y-6">
           <Card className="border-none shadow-md">
             <CardHeader>
               <CardTitle>Daily Check-in</CardTitle>
             </CardHeader>
             <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Label>How are you feeling?</Label>
                  <div className="flex justify-center py-4">
                    {getMoodIcon(moodLevel[0])}
                  </div>
                  <Slider 
                    defaultValue={[5]} 
                    max={10} 
                    step={1} 
                    className="py-4"
                    onValueChange={setMoodLevel}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Terrible</span>
                    <span>Okay</span>
                    <span>Great</span>
                  </div>
                </div>

                <div className="space-y-2">
                   <Label>What's affecting you?</Label>
                   <div className="flex flex-wrap gap-2">
                      {['Work', 'Family', 'Sleep', 'Weather', 'Health', 'Social'].map(tag => (
                        <Button key={tag} variant="outline" size="sm" className="rounded-full h-7 text-xs">
                          {tag}
                        </Button>
                      ))}
                   </div>
                </div>

                <div className="space-y-2">
                  <Label>Add a Note (Optional)</Label>
                  <Textarea placeholder="Describe your day..." className="resize-none" />
                </div>

                <Button className="w-full">Save Entry</Button>
             </CardContent>
           </Card>
        </div>

        {/* Analytics */}
        <div className="lg:col-span-2 space-y-6">
           <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Mood Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockData}>
                      <defs>
                        <linearGradient id="colorMoodPage" x1="0" y1="0" x2="0" y2="1">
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
                            border: 'none', 
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="mood"
                        stroke="hsl(var(--primary))"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorMoodPage)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
           </Card>
           
           <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-none bg-secondary/20">
                 <CardHeader>
                   <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Correlation</CardTitle>
                 </CardHeader>
                 <CardContent className="flex items-center gap-4">
                    <Sun className="w-8 h-8 text-orange-400" />
                    <div>
                       <p className="font-bold text-foreground">Sunny Days</p>
                       <p className="text-sm text-muted-foreground">You tend to feel 20% better</p>
                    </div>
                 </CardContent>
              </Card>
              <Card className="border-none bg-secondary/20">
                 <CardHeader>
                   <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Top Trigger</CardTitle>
                 </CardHeader>
                 <CardContent className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center font-bold">!</div>
                    <div>
                       <p className="font-bold text-foreground">Poor Sleep</p>
                       <p className="text-sm text-muted-foreground">Associated with lower mood</p>
                    </div>
                 </CardContent>
              </Card>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

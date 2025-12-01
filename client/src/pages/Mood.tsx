import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Smile, Meh, Frown, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { format, subDays } from "date-fns";

export default function MoodPage() {
  const [moodLevel, setMoodLevel] = useState([5]);
  const [note, setNote] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [chartData, setChartData] = useState<Array<{ day: string; mood: number }>>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const availableTags = ['Work', 'Family', 'Sleep', 'Weather', 'Health', 'Social'];

  useEffect(() => {
    loadWeeklyMood();
  }, []);

  const loadWeeklyMood = async () => {
    try {
      const entries = await api.getWeeklyMood();
      
      const last7Days = Array.from({ length: 7 }, (_, i) => {
        const date = subDays(new Date(), 6 - i);
        return format(date, 'EEE');
      });

      const dataByDay = new Map<string, number[]>();
      
      entries.forEach(entry => {
        const day = format(new Date(entry.createdAt), 'EEE');
        if (!dataByDay.has(day)) {
          dataByDay.set(day, []);
        }
        dataByDay.get(day)!.push(entry.moodLevel);
      });

      const chartData = last7Days.map(day => {
        const moods = dataByDay.get(day) || [];
        const avgMood = moods.length > 0 
          ? Math.round(moods.reduce((a, b) => a + b, 0) / moods.length) 
          : 0;
        return { day, mood: avgMood };
      });

      setChartData(chartData);
    } catch (error) {
      console.error("Failed to load mood data:", error);
    }
  };

  const getMoodIcon = (val: number) => {
    if (val < 4) return <Frown className="w-12 h-12 text-orange-500" />;
    if (val < 7) return <Meh className="w-12 h-12 text-yellow-500" />;
    return <Smile className="w-12 h-12 text-green-500" />;
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await api.createMoodEntry(
        moodLevel[0],
        note.trim() || undefined,
        selectedTags.length > 0 ? selectedTags : undefined
      );
      toast({
        title: "Mood saved!",
        description: "Your entry has been recorded."
      });
      setNote("");
      setSelectedTags([]);
      setMoodLevel([5]);
      await loadWeeklyMood();
    } catch (error: any) {
      toast({
        title: "Failed to save",
        description: error.message || "Please try again",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold mb-2">Mood Tracker</h1>
        <p className="text-muted-foreground text-base">Track your daily emotions and discover patterns over time. Log your mood level, what's affecting you, and personal notes. Our analytics help you understand your emotional cycles and find what helps you feel better.</p>
      </div>
      <div className="grid lg:grid-cols-3 gap-8">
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
                    value={moodLevel}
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
                      {availableTags.map(tag => (
                        <Button 
                          key={tag} 
                          variant={selectedTags.includes(tag) ? "default" : "outline"} 
                          size="sm" 
                          className="rounded-full h-7 text-xs"
                          onClick={() => toggleTag(tag)}
                        >
                          {tag}
                        </Button>
                      ))}
                   </div>
                </div>

                <div className="space-y-2">
                  <Label>Add a Note (Optional)</Label>
                  <Textarea 
                    placeholder="Describe your day..." 
                    className="resize-none" 
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>

                <Button className="w-full" onClick={handleSave} disabled={loading}>
                  {loading ? "Saving..." : "Save Entry"}
                </Button>
             </CardContent>
           </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
           <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Mood Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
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
                   <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Insights</CardTitle>
                 </CardHeader>
                 <CardContent className="flex items-center gap-4">
                    <Sun className="w-8 h-8 text-orange-400" />
                    <div>
                       <p className="font-bold text-foreground">Keep tracking!</p>
                       <p className="text-sm text-muted-foreground">Patterns emerge over time</p>
                    </div>
                 </CardContent>
              </Card>
              <Card className="border-none bg-secondary/20">
                 <CardHeader>
                   <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">This Week</CardTitle>
                 </CardHeader>
                 <CardContent className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-lg">
                      {chartData.filter(d => d.mood > 0).length}
                    </div>
                    <div>
                       <p className="font-bold text-foreground">Entries logged</p>
                       <p className="text-sm text-muted-foreground">Great progress!</p>
                    </div>
                 </CardContent>
              </Card>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

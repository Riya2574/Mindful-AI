import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

const data = [
  { day: "Mon", mood: 6 },
  { day: "Tue", mood: 5 },
  { day: "Wed", mood: 8 },
  { day: "Thu", mood: 7 },
  { day: "Fri", mood: 4 },
  { day: "Sat", mood: 9 },
  { day: "Sun", mood: 8 },
];

export function MoodTrackerPreview() {
  const [, setLocation] = useLocation();

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <Card className="glass-panel border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-lg font-medium">Weekly Mood Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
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
                        fill="url(#colorMood)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-6 flex gap-4">
                    <div className="flex-1 bg-background/50 p-4 rounded-xl">
                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Average</p>
                        <p className="text-2xl font-bold text-foreground">7.4</p>
                    </div>
                    <div className="flex-1 bg-background/50 p-4 rounded-xl">
                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Best Day</p>
                        <p className="text-2xl font-bold text-foreground">Saturday</p>
                    </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 text-xs font-bold uppercase tracking-wider mb-6">
              Data-Driven Insights
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Understand your emotional patterns</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our AI doesn't just listen; it remembers. Visualizing your mood over time helps you identify triggers, celebrate progress, and understand what truly affects your well-being.
            </p>
            <ul className="space-y-4 mb-8">
              {["Sleep correlation analysis", "Activity impact tracking", "Social interaction logs", "Personalized improvement tips"].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Button className="rounded-full px-8 h-12 group" onClick={() => setLocation('/auth')}>
              Start Tracking <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

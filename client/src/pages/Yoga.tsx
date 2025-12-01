import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Play, CheckCircle, Clock } from "lucide-react";

const yogaRoutines = [
  {
    id: 1,
    title: "Morning Energizer",
    description: "Start your day with energizing poses and sun salutations",
    difficulty: "Beginner",
    duration: "15 min",
    poses: ["Sun Salutation (5x)", "Warrior I", "Warrior II", "Tree Pose", "Corpse Pose"],
    benefits: ["Boosts energy", "Improves focus", "Increases flexibility"]
  },
  {
    id: 2,
    title: "Evening Wind Down",
    description: "Relaxing poses to calm your mind before sleep",
    difficulty: "Beginner",
    duration: "20 min",
    poses: ["Child's Pose", "Cat-Cow Stretch", "Forward Fold", "Legs Up the Wall", "Corpse Pose"],
    benefits: ["Reduces anxiety", "Improves sleep", "Relieves tension"]
  },
  {
    id: 3,
    title: "Stress Relief Flow",
    description: "Gentle movements to release tension and stress",
    difficulty: "Intermediate",
    duration: "25 min",
    poses: ["Neck Rolls", "Shoulder Shrugs", "Seated Twist", "Hip Circles", "Bridge Pose", "Corpse Pose"],
    benefits: ["Releases stress", "Improves digestion", "Calms nervous system"]
  },
  {
    id: 4,
    title: "Strength & Balance",
    description: "Build strength and improve balance with challenging poses",
    difficulty: "Intermediate",
    duration: "30 min",
    poses: ["Plank", "Downward Dog", "Warrior III", "Boat Pose", "Chair Pose", "Corpse Pose"],
    benefits: ["Builds strength", "Improves balance", "Boosts confidence"]
  }
];

export default function YogaPage() {
  const [activeRoutine, setActiveRoutine] = useState<number | null>(null);
  const [completed, setCompleted] = useState<number[]>([]);

  const handleComplete = (routineId: number) => {
    if (!completed.includes(routineId)) {
      setCompleted([...completed, routineId]);
    }
    setActiveRoutine(null);
  };

  if (activeRoutine) {
    const routine = yogaRoutines.find(r => r.id === activeRoutine);
    if (!routine) return null;

    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <Button 
            variant="ghost" 
            className="mb-6"
            onClick={() => setActiveRoutine(null)}
          >
            ← Back to Yoga
          </Button>

          <Card className="border-none shadow-md mb-6">
            <CardHeader>
              <CardTitle className="text-2xl">{routine.title}</CardTitle>
              <CardDescription>{routine.description}</CardDescription>
              <div className="flex gap-4 mt-4">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                  {routine.difficulty}
                </span>
                <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" /> {routine.duration}
                </span>
              </div>
            </CardHeader>
          </Card>

          <Card className="border-none shadow-md mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Poses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {routine.poses.map((pose, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-semibold">
                      {i + 1}
                    </div>
                    <p className="text-sm font-medium">{pose}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Benefits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {routine.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    {benefit}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button 
            className="w-full text-lg h-12 mb-4"
            onClick={() => handleComplete(activeRoutine)}
          >
            Complete Session
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Yoga for Mental Health</h1>
          <p className="text-muted-foreground text-base">Strengthen your body and calm your mind with guided yoga routines. From energizing morning sessions to relaxing evening flows, find the perfect routine for your needs.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {yogaRoutines.map((routine) => {
            const isCompleted = completed.includes(routine.id);
            return (
              <Card key={routine.id} className="border-none shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                <div className="h-32 bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                  <span className="text-5xl">🧘</span>
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-lg">{routine.title}</CardTitle>
                    {isCompleted && (
                      <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                    )}
                  </div>
                  <CardDescription>{routine.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2 flex-wrap">
                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                      {routine.difficulty}
                    </span>
                    <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {routine.duration}
                    </span>
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => setActiveRoutine(routine.id)}
                  >
                    <Play className="w-4 h-4 mr-2" /> Start
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="border-none bg-secondary/30">
          <CardHeader>
            <CardTitle>Yoga Tips for Mental Health</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>✓ Practice consistently for best results (3-4 times per week)</li>
              <li>✓ Focus on your breath during each pose</li>
              <li>✓ Listen to your body and don't push too hard</li>
              <li>✓ Practice at the same time each day for better consistency</li>
              <li>✓ Combine yoga with meditation for deeper relaxation</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

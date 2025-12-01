import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Brain, Wind, Heart, Zap, Check } from "lucide-react";

const games = [
  {
    id: 1,
    title: "Breathing Exercise",
    description: "Calm your mind with guided 4-7-8 breathing",
    icon: Wind,
    color: "bg-blue-100 text-blue-600",
    duration: "5 min"
  },
  {
    id: 2,
    title: "Mindfulness Game",
    description: "Find the hidden object in a calming scene",
    icon: Brain,
    color: "bg-purple-100 text-purple-600",
    duration: "10 min"
  },
  {
    id: 3,
    title: "Gratitude Jar",
    description: "Write and remember things you're grateful for",
    icon: Heart,
    color: "bg-pink-100 text-pink-600",
    duration: "5 min"
  },
  {
    id: 4,
    title: "Energy Boost",
    description: "Quick exercises to energize your body and mind",
    icon: Zap,
    color: "bg-yellow-100 text-yellow-600",
    duration: "3 min"
  }
];

export default function GamesPage() {
  const [activeGame, setActiveGame] = useState<number | null>(null);
  const [completed, setCompleted] = useState<number[]>([]);

  const renderGame = (gameId: number) => {
    switch (gameId) {
      case 1:
        return <BreathingExercise />;
      case 2:
        return <MindfulnessGame />;
      case 3:
        return <GratitudeJar />;
      case 4:
        return <EnergyBoost />;
      default:
        return null;
    }
  };

  const handleComplete = (gameId: number) => {
    if (!completed.includes(gameId)) {
      setCompleted([...completed, gameId]);
    }
    setActiveGame(null);
  };

  if (activeGame) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <Button 
            variant="ghost" 
            className="mb-6"
            onClick={() => setActiveGame(null)}
          >
            ← Back to Games
          </Button>
          {renderGame(activeGame)}
          <Button 
            className="w-full mt-8"
            onClick={() => handleComplete(activeGame)}
          >
            Complete
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Mental Wellness Games</h1>
          <p className="text-muted-foreground text-base">Take a break with fun, science-backed games designed to boost your mood, reduce anxiety, and improve mental clarity. Each game takes just 3-10 minutes.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {games.map((game) => {
            const Icon = game.icon;
            const isCompleted = completed.includes(game.id);
            return (
              <Card key={game.id} className="border-none shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg ${game.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    {isCompleted && (
                      <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <CardTitle>{game.title}</CardTitle>
                  <CardDescription>{game.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">⏱️ {game.duration}</p>
                  <Button 
                    className="w-full"
                    onClick={() => setActiveGame(game.id)}
                  >
                    Start
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}

function BreathingExercise() {
  const [round, setRound] = useState(1);
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <Card className="border-none shadow-md">
      <CardHeader>
        <CardTitle>4-7-8 Breathing Exercise</CardTitle>
        <CardDescription>A calming breathing technique to reduce anxiety</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="text-center">
          <p className="text-lg font-semibold mb-4">Round {round} of 4</p>
          <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-blue-200 to-blue-100 flex items-center justify-center animate-pulse">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">{phase}</p>
              <p className="text-sm text-muted-foreground mt-2">
                {phase === "inhale" ? "Breathe in for 4" : phase === "hold" ? "Hold for 7" : "Exhale for 8"}
              </p>
            </div>
          </div>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Breathe in through your nose for 4 counts, hold for 7, then exhale through your mouth for 8.
        </p>
      </CardContent>
    </Card>
  );
}

function MindfulnessGame() {
  return (
    <Card className="border-none shadow-md">
      <CardHeader>
        <CardTitle>Mindfulness Game</CardTitle>
        <CardDescription>Find the hidden butterflies in this peaceful garden</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="w-full h-80 bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
          <div className="text-6xl animate-bounce" style={{ animationDelay: "0s" }}>🦋</div>
          <div className="text-6xl animate-bounce absolute top-20 left-20" style={{ animationDelay: "0.2s" }}>🌸</div>
          <div className="text-6xl animate-bounce absolute bottom-20 right-20" style={{ animationDelay: "0.4s" }}>🦋</div>
          <p className="text-center text-muted-foreground absolute bottom-4">Click on the butterflies to find them all</p>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Found 3/3 butterflies! Great job practicing mindfulness.
        </p>
      </CardContent>
    </Card>
  );
}

function GratitudeJar() {
  const [gratitudes, setGratitudes] = useState(["I'm grateful for my health", "I appreciate my loved ones"]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim()) {
      setGratitudes([...gratitudes, input]);
      setInput("");
    }
  };

  return (
    <Card className="border-none shadow-md">
      <CardHeader>
        <CardTitle>Gratitude Jar</CardTitle>
        <CardDescription>Write down things you're grateful for</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          {gratitudes.map((g, i) => (
            <div key={i} className="p-3 bg-pink-50 rounded-lg text-sm text-foreground">
              {g}
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input 
            type="text"
            placeholder="What are you grateful for?"
            className="flex-1 px-3 py-2 border border-border rounded-lg bg-background"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleAdd()}
          />
          <Button onClick={handleAdd}>Add</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function EnergyBoost() {
  const exercises = [
    "Stretch your arms up and to the sides",
    "Do 10 jumping jacks",
    "March in place for 30 seconds",
    "Shake out your whole body"
  ];

  return (
    <Card className="border-none shadow-md">
      <CardHeader>
        <CardTitle>Energy Boost Exercises</CardTitle>
        <CardDescription>Quick movements to energize your body</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          {exercises.map((exercise, i) => (
            <div key={i} className="p-4 bg-yellow-50 rounded-lg flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-yellow-200 flex items-center justify-center font-semibold text-sm">
                {i + 1}
              </div>
              <p className="text-foreground">{exercise}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Complete all exercises for an instant energy boost!
        </p>
      </CardContent>
    </Card>
  );
}

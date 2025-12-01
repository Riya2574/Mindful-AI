import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MessageCircleHeart, Activity, ShieldAlert, Sparkles, Brain, Clock, Users, BarChart3 } from "lucide-react";
import moodImage from "@assets/generated_images/abstract_visualization_of_mood_and_emotions.png";
import chatImage from "@assets/generated_images/concept_art_for_ai_chat_support.png";
import crisisImage from "@assets/generated_images/crisis_prevention_and_safety_support.png";
import planImage from "@assets/generated_images/personalized_mental_wellness_plans.png";

export function FeatureSection() {
  const features = [
    {
      icon: <MessageCircleHeart className="w-6 h-6 text-primary" />,
      title: "Chat-based Support",
      description: "Immediate access to CBT-based conversational support. Available 24/7, whenever you need to talk.",
      image: chatImage,
      bg: "bg-blue-50 dark:bg-blue-950/30"
    },
    {
      icon: <Activity className="w-6 h-6 text-purple-500" />,
      title: "Mood Tracking",
      description: "AI detects patterns in your mood, sleep, and activity to help you understand your emotional cycles.",
      image: moodImage,
      bg: "bg-purple-50 dark:bg-purple-950/30"
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-orange-500" />,
      title: "Crisis Prevention",
      description: "Intelligent algorithms that can detect early warning signs and connect you to emergency support if needed.",
      image: crisisImage,
      bg: "bg-orange-50 dark:bg-orange-950/30"
    },
    {
      icon: <Sparkles className="w-6 h-6 text-teal-500" />,
      title: "Personalized Plans",
      description: "Get tailored suggestions for meditation, journaling, and exercises based on your unique history.",
      image: planImage,
      bg: "bg-teal-50 dark:bg-teal-950/30"
    }
  ];

  const benefits = [
    { icon: <Users className="w-5 h-5" />, text: "No Judgment - Safe space to share" },
    { icon: <Clock className="w-5 h-5" />, text: "Available Anytime - 24/7 support" },
    { icon: <BarChart3 className="w-5 h-5" />, text: "Data-Driven - Pattern analysis" },
    { icon: <Brain className="w-5 h-5" />, text: "Scalable Care - For everyone" },
  ];

  return (
    <section id="features" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Comprehensive Mental Health Support</h2>
          <p className="text-muted-foreground text-lg">
            Combining empathetic AI with proven therapeutic techniques to provide holistic care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card key={index} className={`border-none shadow-none overflow-hidden group ${feature.bg}`}>
              <div className="grid md:grid-cols-2 h-full">
                <div className="p-8 flex flex-col justify-center">
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-black/20 flex items-center justify-center mb-6 shadow-sm">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-2xl mb-3">{feature.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </div>
                {feature.image ? (
                  <div className="relative h-64 md:h-auto overflow-hidden">
                    <img 
                      src={feature.image} 
                      alt={feature.title} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                     <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white/10 dark:to-black/10" />
                  </div>
                ) : (
                  <div className="relative h-64 md:h-auto bg-white/40 dark:bg-black/20 flex items-center justify-center p-8">
                     <div className="grid grid-cols-2 gap-4 opacity-50">
                        <div className="w-16 h-16 rounded-full bg-current opacity-20 animate-pulse" style={{ color: 'currentColor' }} />
                        <div className="w-16 h-16 rounded-full bg-current opacity-30" />
                        <div className="w-16 h-16 rounded-full bg-current opacity-10" />
                        <div className="w-16 h-16 rounded-full bg-current opacity-40" />
                     </div>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {benefits.map((benefit, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-colors">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3">
                {benefit.icon}
              </div>
              <span className="font-medium text-foreground">{benefit.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

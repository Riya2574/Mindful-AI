import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { FeatureSection } from "@/components/home/FeatureSection";
import { MoodTrackerPreview } from "@/components/home/MoodTrackerPreview";
import { CrisisBanner } from "@/components/home/CrisisBanner";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <Hero />
        <FeatureSection />
        <MoodTrackerPreview />
        
        {/* CTA Section */}
        <section className="py-24 container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto bg-primary/5 rounded-3xl p-12 border border-primary/10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to prioritize your mind?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of others finding balance and clarity with MindfulAI. 
              Your journey to better mental health starts with a single conversation.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="rounded-full px-8 text-lg h-14" onClick={() => setLocation("/auth")}>
                Get Started for Free
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              No credit card required. Basic plan is free forever.
            </p>
          </div>
        </section>

        <CrisisBanner />
      </main>
      
      <footer className="bg-background border-t border-border py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-primary" />
            <span className="font-heading font-bold text-lg">MindfulAI</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Safety</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
          <div className="text-sm text-muted-foreground">
            © 2025 MindfulAI Inc.
          </div>
        </div>
      </footer>
    </div>
  );
}

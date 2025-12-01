import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/abstract_calming_hero_background_with_soft_3d_shapes.png";
import { useLocation } from "wouter";

export function Hero() {
  const [, setLocation] = useLocation();
  
  return (
    <section className="relative min-h-screen pt-20 flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Calming Abstract Background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/20 to-background" />
      </div>

      <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Always here for you
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground leading-[1.1] mb-6">
            Mental wellness, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-500">reimagined with AI.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
            Experience judgment-free support 24/7. From chat-based therapy to personalized coping strategies, MindfulAI is your pocket companion for better mental health.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="rounded-full px-8 h-12 text-base shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all" onClick={() => setLocation('/auth')}>
              Start Chatting Now
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base bg-white/50 backdrop-blur-sm border-white/40 hover:bg-white/80" onClick={() => window.location.hash = 'features'}>
              View Features
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-background flex items-center justify-center overflow-hidden">
                   <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="avatar" />
                </div>
              ))}
            </div>
            <p>Trusted by 10,000+ users worldwide</p>
          </div>
        </motion.div>

        {/* Abstract visual representation */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="hidden lg:block relative"
        >
             <div className="glass-panel rounded-2xl p-6 max-w-md mx-auto transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center gap-3 mb-4 border-b border-border/50 pb-3">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="space-y-4">
                    <div className="bg-primary/10 p-3 rounded-lg rounded-tl-none self-start max-w-[80%]">
                        <p className="text-sm text-foreground">I've been feeling really anxious about work lately. It never seems to stop.</p>
                    </div>
                    <div className="bg-secondary p-3 rounded-lg rounded-tr-none self-end max-w-[80%] ml-auto">
                        <p className="text-sm text-foreground">I hear you. Constant work pressure can be overwhelming. Have you been able to take any small breaks today?</p>
                    </div>
                     <div className="bg-primary/10 p-3 rounded-lg rounded-tl-none self-start max-w-[80%]">
                        <p className="text-sm text-foreground">Not really, I feel guilty if I step away.</p>
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border/50">
                    <div className="h-10 bg-muted/50 rounded-full w-full flex items-center px-4 text-muted-foreground text-sm">
                        Type a message...
                    </div>
                </div>
             </div>
        </motion.div>
      </div>
    </section>
  );
}

import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CrisisBanner() {
  return (
    <div className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
            <Phone className="w-5 h-5 text-destructive" /> 
            Immediate Crisis Support
          </h3>
          <p className="text-slate-400 max-w-xl">
            If you or someone you know is in immediate danger, AI is not the answer. 
            Please reach out to emergency services or a crisis hotline immediately.
          </p>
        </div>
        <div className="flex gap-4">
          <Button variant="destructive" className="rounded-full">
            Find a Helpline
          </Button>
          <Button variant="outline" className="rounded-full border-white/20 text-white hover:bg-white/10 hover:text-white">
            Emergency Mode
          </Button>
        </div>
      </div>
    </div>
  );
}

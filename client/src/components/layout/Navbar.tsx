import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [, setLocation] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-white"
              >
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <span className="font-heading font-bold text-xl text-foreground">MindfulAI</span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="/#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Features</a>
          <a href="/#methodology" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Why AI?</a>
          <a href="/#resources" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Resources</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => setLocation('/auth')}>Log in</Button>
          <Button size="sm" className="rounded-full px-6" onClick={() => setLocation('/auth')}>Get Started</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-border p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          <a href="/#features" className="text-sm font-medium p-2" onClick={() => setIsOpen(false)}>Features</a>
          <a href="/#methodology" className="text-sm font-medium p-2" onClick={() => setIsOpen(false)}>Why AI?</a>
          <a href="/#resources" className="text-sm font-medium p-2" onClick={() => setIsOpen(false)}>Resources</a>
          <div className="flex flex-col gap-2 mt-2">
            <Button variant="outline" className="w-full justify-center" onClick={() => { setIsOpen(false); setLocation('/auth'); }}>Log in</Button>
            <Button className="w-full justify-center" onClick={() => { setIsOpen(false); setLocation('/auth'); }}>Get Started</Button>
          </div>
        </div>
      )}
    </nav>
  );
}

import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Bee } from "./Bee";

export const CTA = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-[2.5rem] honey-bg p-10 md:p-20 text-center">
          {/* Decorative bees */}
          <div className="absolute top-8 left-8 opacity-40 animate-float">
            <Bee size={48} />
          </div>
          <div className="absolute bottom-8 right-8 opacity-40 animate-float" style={{ animationDelay: "2s" }}>
            <Bee size={64} />
          </div>
          <div className="absolute top-1/3 right-1/4 opacity-30 animate-float" style={{ animationDelay: "4s" }}>
            <Bee size={32} />
          </div>

          <div className="relative max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-foreground/70 mb-5">
              Final chapter — your turn
            </p>
            <h2 className="font-display text-4xl md:text-7xl font-black tracking-tighter text-primary-foreground mb-6">
              Your journey <span className="italic font-light">starts</span> now.
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-xl mx-auto">
              Three minutes from now, you could have a full itinerary. The hive is ready when you are.
            </p>
            <Button variant="dark" size="xl" className="group animate-pulse-glow shadow-2xl">
              Start Your Journey
              <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BeeVideo } from "./BeeVideo";
import heroImg from "@/assets/hero-paradise.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImg}
          alt="Tropical paradise island at golden hour"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />
        <div className="absolute inset-0 honeycomb-pattern opacity-60" />
      </div>

      {/* Floating bees */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute animate-bee-fly" style={{ animationDelay: "0s", top: "15%" }}>
          <BeeVideo size={64} />
        </div>
        <div className="absolute animate-bee-fly" style={{ animationDelay: "-8s", top: "55%" }}>
          <BeeVideo size={52} />
        </div>
        <div className="absolute animate-bee-fly" style={{ animationDelay: "-14s", top: "75%" }}>
          <BeeVideo size={80} />
        </div>
      </div>

      <div className="container mx-auto relative">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 animate-fade-in">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Trusted by 50,000+ honey-seeking travelers</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tighter mb-6 animate-fade-in-slow">
            Escape the <span className="italic font-light">busy life</span>
            <br />
            <span className="honey-text">plan your perfect</span> trip.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            From hustle to honey — your dream destination awaits. Curated escapes for the always-on, designed to feel effortless.
          </p>

          <div className="flex flex-wrap items-center gap-4 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <Button variant="honey" size="xl" className="group">
              Start Your Journey
              <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="xl" className="rounded-full border-2">
              <MapPin className="mr-1 h-5 w-5" />
              Explore destinations
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg animate-fade-in" style={{ animationDelay: "0.7s" }}>
            {[
              { num: "120+", label: "Destinations" },
              { num: "4.9★", label: "Avg rating" },
              { num: "24/7", label: "Concierge" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl md:text-4xl font-black honey-text">{s.num}</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import { Check, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const tiers = [
  {
    name: "Starter",
    price: "₹4,999",
    desc: "Perfect for weekend getaways",
    features: ["3-day itinerary", "Basic stays", "Email support", "Group bookings"],
    highlighted: false,
  },
  {
    name: "Premium",
    price: "₹12,999",
    desc: "Most loved by busy professionals",
    features: ["7-day curated trip", "Boutique stays", "24/7 concierge", "Priority booking", "Local experiences", "Free cancellation"],
    highlighted: true,
  },
  {
    name: "Luxury",
    price: "₹29,999",
    desc: "When only the best will do",
    features: ["Everything in Premium", "5-star resorts", "Private transfers", "Personal travel designer", "Spa & dining credits", "VIP airport service"],
    highlighted: false,
  },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 md:py-32 relative">
      <div className="container mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">
            Pick your hive
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black tracking-tighter">
            Simple, sweet <span className="italic font-light">pricing.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {tiers.map((t, i) => (
            <Tier key={t.name} {...t} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Tier = ({
  name,
  price,
  desc,
  features,
  highlighted,
  delay,
}: (typeof tiers)[number] & { delay: number }) => {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`relative p-8 rounded-3xl border-2 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${
        highlighted
          ? "border-primary bg-gradient-to-br from-primary/15 via-primary/5 to-transparent shadow-honey scale-100 md:scale-105 animate-pulse-glow"
          : "border-border bg-card hover:border-primary/40"
      }`}
    >
      {highlighted && (
        <>
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary via-primary-glow to-primary opacity-30 blur-xl -z-10" />
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 honey-bg rounded-full px-4 py-1.5 flex items-center gap-1.5 shadow-soft">
            <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
            <span className="text-xs font-bold text-primary-foreground uppercase tracking-wider">
              Most Popular
            </span>
          </div>
        </>
      )}

      <h3 className="font-display text-2xl font-black mb-1">{name}</h3>
      <p className="text-sm text-muted-foreground mb-6">{desc}</p>
      <div className="flex items-baseline gap-1 mb-8">
        <span className="font-display text-5xl font-black">{price}</span>
        <span className="text-muted-foreground text-sm">/trip</span>
      </div>

      <Button
        variant={highlighted ? "honey" : "outline"}
        size="lg"
        className="w-full mb-8"
      >
        Choose {name}
      </Button>

      <ul className="space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm">
            <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${highlighted ? "honey-bg" : "bg-muted"}`}>
              <Check className={`h-3 w-3 ${highlighted ? "text-primary-foreground" : "text-foreground"}`} strokeWidth={3} />
            </div>
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

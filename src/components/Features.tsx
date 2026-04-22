import { Calendar, Wallet, Compass, HeadphonesIcon } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const features = [
  {
    icon: Calendar,
    title: "Easy Booking",
    desc: "Three taps from craving to confirmation. Zero paperwork, zero hassle.",
  },
  {
    icon: Wallet,
    title: "Budget Friendly",
    desc: "Honest pricing with transparent breakdowns. No hidden stings.",
  },
  {
    icon: Compass,
    title: "Personalized Trips",
    desc: "AI-curated itineraries that learn what makes your soul light up.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    desc: "Real humans, instant answers. Your hive is always one tap away.",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-24 md:py-32 relative">
      <div className="container mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">
            Why we're different
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black tracking-tighter">
            Built for the <span className="italic font-light">always-on</span> traveler.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({
  icon: Icon,
  title,
  desc,
  delay,
}: {
  icon: typeof Calendar;
  title: string;
  desc: string;
  delay: number;
}) => {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`group relative p-8 rounded-3xl border border-border bg-card hover:bg-gradient-to-br hover:from-primary/5 hover:to-transparent transition-all duration-700 hover:-translate-y-2 hover:shadow-honey ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="w-14 h-14 rounded-2xl honey-bg flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
        <Icon className="h-7 w-7 text-primary-foreground" strokeWidth={2.2} />
      </div>
      <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
};

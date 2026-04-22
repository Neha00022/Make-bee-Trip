import { Bee } from "./Bee";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const points = [
  { num: "01", title: "Fast planning", desc: "Build a 7-day itinerary in under 3 minutes." },
  { num: "02", title: "Curated hives", desc: "Local experts vet every stay, every meal, every moment." },
  { num: "03", title: "Stress-free booking", desc: "One contract. One payment. One source of truth." },
];

export const WhyUs = () => {
  const { ref, visible } = useScrollReveal();
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 honeycomb-pattern opacity-50 -z-10" />
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Story */}
          <div
            ref={ref}
            className={`relative transition-all duration-1000 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 honey-bg rounded-[3rem] rotate-3" />
              <div className="absolute inset-0 bg-secondary rounded-[3rem] -rotate-3 flex items-center justify-center">
                <div className="text-center px-8">
                  <Bee size={120} className="mx-auto animate-float" />
                  <p className="font-display text-3xl font-black text-secondary-foreground mt-6 italic leading-tight">
                    "Bees know exactly where the sweetest flowers bloom."
                  </p>
                  <p className="text-secondary-foreground/60 text-sm mt-4">— Our founding philosophy</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">
              Our story
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-black tracking-tighter mb-6">
              Why a <span className="italic font-light">bee?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Because bees are the world's busiest builders — and yet they always know
              where the honey flows. We believe you deserve the same: relentless work
              rewarded with sweet, intentional escapes.
            </p>

            <div className="space-y-6">
              {points.map((p) => (
                <div key={p.num} className="flex gap-5 group">
                  <div className="font-display text-3xl font-black text-primary/30 group-hover:text-primary transition-colors">
                    {p.num}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold mb-1">{p.title}</h3>
                    <p className="text-muted-foreground">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

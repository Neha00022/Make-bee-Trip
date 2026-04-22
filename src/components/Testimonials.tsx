import { useEffect, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";

const reviews = [
  {
    name: "Aanya Sharma",
    role: "Product Manager, Bangalore",
    avatar: "AS",
    color: "bg-amber-200",
    text: "I planned a 10-day Bali escape during a stand-up. By Friday, I was sipping coconut on a beach. This is what travel should feel like.",
    rating: 5,
  },
  {
    name: "Rohan Mehta",
    role: "Founder, Mumbai",
    avatar: "RM",
    color: "bg-orange-200",
    text: "The curation is unreal. Every restaurant, every hidden viewpoint — like having a local best friend in every city.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Designer, Delhi",
    avatar: "PN",
    color: "bg-yellow-200",
    text: "I'm picky. Make Bee Trip nailed Manali for me — boutique stay, zero crowds, maximum mountain magic. Booking my next one now.",
    rating: 5,
  },
  {
    name: "Karan Verma",
    role: "Consultant, Pune",
    avatar: "KV",
    color: "bg-amber-300",
    text: "Stress-free from search to suitcase. The 24/7 concierge actually answers — at 2am, in a different timezone. Game changer.",
    rating: 5,
  },
];

export const Testimonials = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % reviews.length), 5500);
    return () => clearInterval(t);
  }, []);

  const prev = () => setIdx((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIdx((i) => (i + 1) % reviews.length);

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-secondary text-secondary-foreground relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto relative">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">
            Stories from the hive
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black tracking-tighter">
            Loved by <span className="honey-text italic">busy people</span>.
          </h2>
        </div>

        <div className="relative max-w-4xl">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${idx * 100}%)` }}
            >
              {reviews.map((r) => (
                <div key={r.name} className="min-w-full pr-4">
                  <div className="glass bg-white/5 border-white/10 rounded-3xl p-8 md:p-12">
                    <Quote className="h-10 w-10 text-primary mb-6" />
                    <div className="flex gap-1 mb-6">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="font-display text-2xl md:text-3xl leading-snug mb-8">
                      "{r.text}"
                    </p>
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-full ${r.color} flex items-center justify-center font-bold text-secondary`}
                      >
                        {r.avatar}
                      </div>
                      <div>
                        <p className="font-bold">{r.name}</p>
                        <p className="text-sm opacity-70">{r.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Review ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === idx ? "w-10 bg-primary" : "w-5 bg-white/30"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={prev} className="rounded-full text-secondary-foreground hover:bg-white/10">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={next} className="rounded-full text-secondary-foreground hover:bg-white/10">
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

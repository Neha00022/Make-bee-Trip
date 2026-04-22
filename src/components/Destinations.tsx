import { ArrowUpRight, Star } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import goa from "@/assets/dest-goa.jpg";
import manali from "@/assets/dest-manali.jpg";
import bali from "@/assets/dest-bali.jpg";
import dubai from "@/assets/dest-dubai.jpg";

const dests = [
  { name: "Goa", country: "India", img: goa, price: "₹14,999", rating: 4.9, tag: "Beach" },
  { name: "Manali", country: "Himalayas", img: manali, price: "₹19,499", rating: 4.8, tag: "Mountain" },
  { name: "Bali", country: "Indonesia", img: bali, price: "₹49,999", rating: 4.9, tag: "Tropical" },
  { name: "Dubai", country: "UAE", img: dubai, price: "₹64,999", rating: 4.7, tag: "Luxury" },
];

export const Destinations = () => {
  return (
    <section id="destinations" className="py-24 md:py-32 bg-muted/40 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">
              The hive's favorites
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-black tracking-tighter">
              Top <span className="honey-text italic">destinations</span> picked for you.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Hand-curated by humans, refined by data. Every place earns its spot in the hive.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {dests.map((d, i) => (
            <Card key={d.name} {...d} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Card = ({
  name,
  country,
  img,
  price,
  rating,
  tag,
  delay,
}: (typeof dests)[number] & { delay: number }) => {
  const { ref, visible } = useScrollReveal();
  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`group relative aspect-[3/4] rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 hover:-translate-y-2 hover:shadow-honey ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <img
        src={img}
        alt={`${name}, ${country}`}
        loading="lazy"
        width={800}
        height={1024}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

      <div className="absolute top-4 left-4 flex gap-2">
        <span className="glass rounded-full px-3 py-1 text-xs font-semibold text-white border-white/20">
          {tag}
        </span>
      </div>
      <div className="absolute top-4 right-4 flex items-center gap-1 glass rounded-full px-2.5 py-1 border-white/20">
        <Star className="h-3 w-3 fill-primary text-primary" />
        <span className="text-xs font-bold text-white">{rating}</span>
      </div>

      <div className="absolute bottom-0 inset-x-0 p-6 text-white">
        <p className="text-xs uppercase tracking-widest opacity-80 mb-1">{country}</p>
        <h3 className="font-display text-3xl font-black mb-3">{name}</h3>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs opacity-70">Starting at</p>
            <p className="font-display text-xl font-bold">{price}</p>
          </div>
          <button className="w-11 h-11 rounded-full honey-bg flex items-center justify-center transition-transform group-hover:rotate-45">
            <ArrowUpRight className="h-5 w-5 text-primary-foreground" />
          </button>
        </div>
      </div>
    </article>
  );
};

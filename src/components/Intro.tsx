import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";

/**
 * Intro section — dark, restless, "stress" mood.
 * Sits between Hero and Discovery to start the scroll story.
 */
export const Intro = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lights = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const skyline = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const headline = useTransform(scrollYProgress, [0.1, 0.5], [60, 0]);
  const opacity = useTransform(scrollYProgress, [0.05, 0.35, 0.9, 1], [0, 1, 1, 0.4]);

  return (
    <section
      ref={ref}
      className="relative min-h-[110vh] overflow-hidden bg-secondary text-secondary-foreground"
    >
      {/* Faux city skyline silhouettes */}
      <motion.div
        style={{ y: skyline }}
        className="absolute inset-x-0 bottom-0 h-2/3"
      >
        <svg
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          className="w-full h-full"
          aria-hidden
        >
          <defs>
            <linearGradient id="bldg" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="hsl(220 25% 10%)" />
              <stop offset="100%" stopColor="hsl(220 30% 4%)" />
            </linearGradient>
          </defs>
          <path
            d="M0 400 V200 H80 V140 H140 V200 H200 V100 H260 V180 H320 V60 H380 V160 H440 V120 H520 V200 H580 V80 H660 V180 H720 V140 H800 V40 H860 V160 H920 V100 H990 V200 H1060 V120 H1130 V180 H1200 V400 Z"
            fill="url(#bldg)"
          />
        </svg>
      </motion.div>

      {/* Streaking "fast life" lights */}
      <motion.div
        style={{ x: lights }}
        className="absolute inset-x-0 bottom-[18%] h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-70"
      />
      <motion.div
        style={{ x: useTransform(scrollYProgress, [0, 1], [0, 240]) }}
        className="absolute inset-x-0 bottom-[24%] h-px bg-gradient-to-r from-transparent via-primary-glow to-transparent opacity-40"
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,hsl(220_25%_6%)_85%)]" />

      <div className="relative container mx-auto min-h-[110vh] flex items-center">
        <motion.div style={{ y: headline, opacity }} className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/80 mb-6">
            Chapter I — The Hustle
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter leading-[1.05]">
            Life feels <span className="italic font-light text-white/60">busy…</span>
            <br />
            like a bee with <span className="honey-text">no rest.</span>
          </h2>
          <p className="mt-8 text-lg text-white/60 max-w-md">
            Calendars stacked. Notifications endless. Somewhere between the meetings
            and the metrics, the wings forgot how to slow down.
          </p>
          <div className="mt-12 flex items-center gap-3 text-white/50 text-sm">
            <ArrowDown className="h-4 w-4 animate-bounce" />
            Keep scrolling — the story unfolds
          </div>
        </motion.div>
      </div>
    </section>
  );
};

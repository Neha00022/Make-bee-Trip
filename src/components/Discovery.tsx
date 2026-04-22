import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Discovery — a transition section: night fades into golden dawn.
 */
export const Discovery = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const dawn = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const sunY = useTransform(scrollYProgress, [0, 1], ["120%", "20%"]);
  const sunScale = useTransform(scrollYProgress, [0, 1], [0.6, 1.4]);
  const textY = useTransform(scrollYProgress, [0.1, 0.6], [80, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.5, 0.95], [0, 1, 1]);

  return (
    <section
      ref={ref}
      className="relative min-h-[110vh] overflow-hidden bg-secondary"
    >
      {/* Animated sky gradient */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, hsl(var(--secondary)) 0%, hsl(var(--primary) / 0.6) 60%, hsl(var(--primary)) 100%)",
          opacity: dawn,
        }}
      />

      {/* Rising sun */}
      <motion.div
        style={{ y: sunY, scale: sunScale }}
        className="absolute left-1/2 -translate-x-1/2 w-[60vw] max-w-[700px] aspect-square rounded-full"
      >
        <div className="w-full h-full rounded-full bg-gradient-to-br from-primary-glow via-primary to-primary blur-2xl opacity-80" />
        <div className="absolute inset-[12%] rounded-full bg-gradient-to-br from-white via-primary-glow to-primary blur-xl" />
      </motion.div>

      {/* Subtle horizon line */}
      <div className="absolute inset-x-0 bottom-1/3 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative container mx-auto min-h-[110vh] flex items-end pb-32">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="max-w-2xl text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-6">
            Chapter II — The Spark
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter leading-[1.05]">
            What if you could <span className="italic font-light">escape</span>
            <br />
            <span className="honey-text">the chaos?</span>
          </h2>
          <p className="mt-8 text-lg text-white/80 max-w-md">
            One small thought. One open tab. One quiet "what if". That's all it
            takes for a bee to remember the meadow.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

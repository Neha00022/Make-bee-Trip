import { motion } from "framer-motion";
import { Sun } from "lucide-react";

/**
 * Experience — bright, joyful interlude. "Turn your hustle into honey."
 */
export const Experience = () => {
  return (
    <section className="relative py-32 md:py-40 overflow-hidden bg-gradient-to-br from-primary-glow via-primary to-primary">
      <div className="absolute inset-0 honeycomb-pattern opacity-30" />

      {/* Floating golden orbs */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/30 blur-xl"
          style={{
            width: 60 + i * 20,
            height: 60 + i * 20,
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
        />
      ))}

      <div className="relative container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/30 backdrop-blur-md mb-8"
        >
          <Sun className="h-10 w-10 text-primary-foreground" strokeWidth={2.2} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter text-primary-foreground leading-[0.95]"
        >
          Turn your <span className="italic font-light">hustle</span>
          <br />
          into <span className="text-white drop-shadow-lg">honey.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 text-lg md:text-xl text-primary-foreground/80 max-w-xl mx-auto"
        >
          Chapter III — where every closed laptop opens a sunrise, and every
          deadline ends in a deep, salt-air breath.
        </motion.p>
      </div>
    </section>
  );
};

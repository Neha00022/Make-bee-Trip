import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { BeeVideo } from "./BeeVideo";

/**
 * ScrollBee — a viewport-fixed bee whose horizontal position
 * weaves left↔right and vertical position drifts top↔bottom
 * as the user scrolls the document. Wings flap continuously
 * via the SVG's built-in animation; rotation reflects velocity.
 */
export const ScrollBee = () => {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 18, mass: 0.5 });

  const [vw, setVw] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  const [vh, setVh] = useState(typeof window !== "undefined" ? window.innerHeight : 800);

  useEffect(() => {
    const onResize = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // 4 horizontal sweeps across the page, with bobbing vertical position
  const x = useTransform(smooth, (v) => {
    const margin = Math.max(40, vw * 0.08);
    const usable = vw - margin * 2;
    // triangle wave: 0→1→0→1... over 4 cycles
    const cycles = 4;
    const t = (v * cycles) % 1;
    const tri = t < 0.5 ? t * 2 : 2 - t * 2;
    return margin + tri * usable;
  });

  const y = useTransform(smooth, (v) => {
    // Slowly drift between 18% and 75% of viewport height
    const min = vh * 0.18;
    const max = vh * 0.72;
    const t = (Math.sin(v * Math.PI * 6) + 1) / 2;
    return min + t * (max - min);
  });

  // Tilt bee left/right based on direction of horizontal motion
  const [angle, setAngle] = useState(0);
  useEffect(() => {
    let prev = x.get();
    const unsub = x.on("change", (val) => {
      const delta = val - prev;
      prev = val;
      const target = Math.max(-25, Math.min(25, delta * 2));
      setAngle(target);
    });
    return () => unsub();
  }, [x]);

  // Hide near top (let hero breathe)
  const opacity = useTransform(scrollYProgress, [0, 0.04, 0.06, 0.95, 0.98], [0, 0, 1, 1, 0]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
      style={{ x, y, opacity }}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ rotate: angle }}
        className="drop-shadow-[0_10px_24px_hsl(var(--primary)/0.55)]"
      >
        <BeeVideo size={84} />
      </motion.div>
    </motion.div>
  );
};

import { motion, useScroll, useTransform } from 'framer-motion';

export function AmbientBackdrop() {
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0px', '180px']);
  const glowBottomY = useTransform(scrollYProgress, [0, 1], ['0px', '-140px']);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle fading technical grid */}
      <motion.div
        style={{ y: gridY }}
        className="ambient-grid-pattern absolute -inset-x-0 -top-24 h-[135vh] will-change-transform"
      />

      {/* Soft liquid silk depth glow - top left */}
      <motion.div
        style={{ y: glowTopY }}
        className="absolute -left-24 -top-24 h-[440px] w-[440px] rounded-full opacity-55 blur-3xl will-change-transform md:h-[580px] md:w-[580px]"
      >
        <div className="h-full w-full rounded-full bg-gradient-to-br from-sky-300/60 via-blue-200/35 to-transparent dark:from-blue-600/25 dark:via-sky-500/10 dark:to-transparent" />
      </motion.div>

      {/* Soft liquid silk depth glow - bottom right */}
      <motion.div
        style={{ y: glowBottomY }}
        className="absolute -bottom-32 -right-24 h-[420px] w-[420px] rounded-full opacity-50 blur-3xl will-change-transform md:h-[560px] md:w-[560px]"
      >
        <div className="h-full w-full rounded-full bg-gradient-to-tl from-blue-300/50 via-cyan-200/30 to-transparent dark:from-amber-500/15 dark:via-red-500/12 dark:to-transparent" />
      </motion.div>
    </div>
  );
}

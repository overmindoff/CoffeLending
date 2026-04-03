"use client";

const EASE: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];


import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "motion/react";
import { Button } from "@heroui/react";

// ─── CSS-animated coffee background ──────────────────────────────────────────
function CoffeeBackground({
  imageScale,
  imageY,
}: {
  imageScale: MotionValue<number>;
  imageY: MotionValue<string>;
}) {
  return (
    <motion.div
      className="absolute inset-0 w-full h-full"
      style={{ scale: imageScale, y: imageY }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 110% at 72% 28%, #3b1505 0%, #1c0903 38%, #0e0603 70%, #080402 100%)",
        }}
      />
      <motion.div
        className="absolute"
        style={{
          top: "-10%", right: "-5%",
          width: "70%", height: "70%",
          background: "radial-gradient(circle, rgba(160,82,45,0.22) 0%, rgba(139,69,19,0.12) 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.06, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 50% 40% at 15% 85%, rgba(100,40,10,0.18) 0%, transparent 70%)",
        }}
      />
      <svg className="absolute inset-0 w-full h-full opacity-[0.035]" aria-hidden="true">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
      <svg
        viewBox="0 0 320 420" fill="none"
        className="absolute right-[-6%] top-1/2 -translate-y-[48%] w-[44vw] max-w-[520px] opacity-[0.07]"
        aria-hidden="true"
      >
        <ellipse cx="160" cy="210" rx="130" ry="190" stroke="#c87941" strokeWidth="2.5" />
        <path d="M160 22 C80 100 80 200 100 290 C115 360 145 390 160 398" stroke="#c87941" strokeWidth="2" strokeLinecap="round" />
        <path d="M160 22 C240 100 240 200 220 290 C205 360 175 390 160 398" stroke="#c87941" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <svg
        viewBox="0 0 200 220" fill="none"
        className="absolute left-[-2%] bottom-[8%] w-[22vw] max-w-[260px] opacity-[0.05]"
        aria-hidden="true"
      >
        <path d="M30 70 L35 175 Q35 185 45 185 L155 185 Q165 185 165 175 L170 70 Z" stroke="#d4956a" strokeWidth="2" />
        <path d="M20 70 L180 70" stroke="#d4956a" strokeWidth="2" strokeLinecap="round" />
        <path d="M165 100 Q195 100 195 120 Q195 145 165 145" stroke="#d4956a" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="100" cy="70" rx="80" ry="14" stroke="#d4956a" strokeWidth="2" />
      </svg>
      {[
        { x: "47%", delay: 0, dur: 3.2 },
        { x: "51%", delay: 0.9, dur: 2.8 },
        { x: "55%", delay: 1.6, dur: 3.5 },
        { x: "44%", delay: 2.3, dur: 2.6 },
        { x: "58%", delay: 0.4, dur: 3.0 },
      ].map((wsp, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: wsp.x, bottom: "28%",
            width: "2px", height: "28px",
            background: "linear-gradient(to top, rgba(245,245,220,0.3), transparent)",
            filter: "blur(1px)",
          }}
          animate={{ y: [0, -90], opacity: [0, 0.5, 0], scaleX: [1, 2.5, 4] }}
          transition={{ duration: wsp.dur, repeat: Infinity, delay: wsp.delay, ease: "easeOut" }}
        />
      ))}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.025) 2px, rgba(0,0,0,0.025) 4px)",
        }}
      />
    </motion.div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100, damping: 30, restDelta: 0.001,
  });

  // Background parallax
  const imageScale = useTransform(smoothProgress, [0, 1], [1.0, 1.12]);
  const imageY = useTransform(smoothProgress, [0, 1], ["0%", "7%"]);

  // Overlay lightens slightly as user scrolls in
  const overlayOpacity = useTransform(smoothProgress, [0, 0.5, 0.85], [0.72, 0.55, 0.42]);

  // Single unified parallax for the whole content block (no relative drift between elements)
  const contentY = useTransform(smoothProgress, [0, 1], ["0px", "-80px"]);

  // Fade content out only at end of hero section (before next section)
  const contentOpacity = useTransform(smoothProgress, [0, 0.65, 0.88], [1, 1, 0]);

  // Scroll indicator fades out early
  const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.08], [1, 0]);

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  // Stagger entrance animation (content visible on load, not on scroll)
  const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
  };
  const lineReveal = {
    hidden: { scaleX: 0, originX: 0 },
    visible: { scaleX: 1, transition: { duration: 0.9, delay: 0.45, ease: EASE } },
  };

  return (
    <section ref={containerRef} className="relative h-[350vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        <CoffeeBackground imageScale={imageScale} imageY={imageY} />

        {/* Gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-coffee-dark/80 via-coffee-dark/50 to-coffee-dark"
          style={{ opacity: overlayOpacity }}
        />

        {/* Side vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 100% at 18% 50%, transparent 40%, rgba(8,4,2,0.65) 100%)",
          }}
        />

        {/* ── Hero content — visible on load, exits on scroll ── */}
        <motion.div
          className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 lg:px-24 max-w-7xl mx-auto w-full"
          style={{ opacity: contentOpacity, y: contentY }}
        >
          {/* Entrance stagger wrapper */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Eyebrow */}
            <motion.span
              variants={fadeUp}
              className="inline-block text-coffee-brown tracking-[0.3em] text-xs sm:text-sm font-semibold uppercase mb-10 sm:mb-12"
            >
              Премиальный авторский кофе
            </motion.span>

            {/* Headline */}
            <div>
              <motion.h1
                variants={fadeUp}
                className="font-display text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold text-coffee-cream leading-[0.95] tracking-tight"
              >
                От зерна
                <br />
                <span className="text-coffee-brown">до чашки</span>
              </motion.h1>
            </div>

            {/* Accent line */}
            <div className="h-[2px] bg-coffee-brown/15 mt-5 sm:mt-6 max-w-xs sm:max-w-sm overflow-hidden">
              <motion.div className="h-full w-full bg-coffee-brown" variants={lineReveal} />
            </div>

            {/* Subheadline */}
            <div>
              <motion.p
                variants={fadeUp}
                className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-xl text-coffee-cream-muted max-w-sm sm:max-w-md font-sans leading-relaxed"
              >
                Авторский кофе, обжаренный с точностью до градуса. Каждое зерно. Каждая нота. Каждая чашка.
              </motion.p>
            </div>

            {/* CTA */}
            <div className="mt-8 sm:mt-10">
              <motion.div variants={fadeUp}>
                <Button
                  onPress={scrollToMenu}
                  size="lg"
                  variant="ghost"
                  className="bg-coffee-brown hover:bg-coffee-brown-light text-coffee-cream font-semibold tracking-widest uppercase text-sm px-8 py-6 transition-colors duration-300 cursor-pointer rounded-none border-0"
                >
                  Смотреть меню
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Scroll indicator ── */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 cursor-default"
          style={{ opacity: scrollIndicatorOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <span className="text-coffee-cream/50 text-xs tracking-[0.25em] uppercase">
            Листайте вниз
          </span>
          {/* Animated chevrons */}
          <div className="flex flex-col items-center gap-0.5">
            {[0, 1, 2].map((i) => (
              <motion.svg
                key={i}
                viewBox="0 0 16 9"
                className="w-4 h-auto"
                animate={{ opacity: [0.2, 0.9, 0.2] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  delay: i * 0.22,
                  ease: "easeInOut",
                }}
                aria-hidden="true"
              >
                <path d="M1 1l7 7 7-7" stroke="#8B4513" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              </motion.svg>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

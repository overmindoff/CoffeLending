"use client";

const EASE: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];


import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Card } from "@heroui/react";

const steps = [
  {
    step: "01",
    title: "Отбор",
    tagline: "Происхождение имеет значение",
    description:
      "Мы работаем только с 1% лучших зелёных зёрен класса спешелти — с единственных плантаций Эфиопии, Колумбии и Гватемалы. Каждый урожай отбирается вручную и прослеживается до конкретной фермы.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
        <ellipse cx="24" cy="30" rx="14" ry="8" stroke="#8B4513" strokeWidth="2" />
        <path d="M24 22 C18 14 10 16 12 24 C14 32 24 30 24 30" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 22 C30 14 38 16 36 24 C34 32 24 30 24 30" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" />
        <circle cx="24" cy="22" r="3" fill="#8B4513" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "Обжарка",
    tagline: "Точность нагрева",
    description:
      "Наши барабанные ростеры малой партии раскрывают сложные сахара и масла каждого зерна. Температурные кривые выверяются до градуса и разрабатываются месяцами каппинга.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
        <circle cx="24" cy="28" r="12" stroke="#8B4513" strokeWidth="2" />
        <path d="M24 16 L24 8" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" />
        <path d="M16 19 L10 13" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 19 L38 13" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 28 Q24 22 30 28" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M20 32 Q24 28 28 32" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Приготовление",
    tagline: "Идеальный налив",
    description:
      "От эспрессо до пуровера — каждый метод настраивается под профиль обжарки. Температура воды, помол и время экстракции — это переменные мастера, а не случайности.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
        <path d="M14 20 L16 38 Q16 40 18 40 L30 40 Q32 40 32 38 L34 20 Z" stroke="#8B4513" strokeWidth="2" strokeLinejoin="round" />
        <path d="M11 20 L37 20" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 26 Q38 26 38 30 Q38 34 32 34" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 10 Q20 6 24 8 Q28 10 24 14" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M26 8 Q26 4 30 6 Q34 8 30 12" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
];

interface StepCardProps {
  step: (typeof steps)[number];
  index: number;
}

function StepCard({ step, index }: StepCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
      transition={{
        duration: 0.7,
        delay: index * 0.18,
        ease: EASE,
      }}
    >
      <Card
        variant="transparent"
        className="group bg-coffee-card border border-white/5 rounded-none hover:border-coffee-brown/40 transition-all duration-500 hover:-translate-y-1"
      >
        <Card.Content className="p-8 sm:p-10 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <span className="font-display text-5xl font-bold text-coffee-brown/20 leading-none select-none">
              {step.step}
            </span>
            <div className="opacity-80 group-hover:opacity-100 transition-opacity duration-300">
              {step.icon}
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-coffee-cream mb-1">
              {step.title}
            </h3>
            <p className="text-coffee-brown text-sm tracking-widest uppercase font-medium">
              {step.tagline}
            </p>
          </div>

          <div className="h-px bg-gradient-to-r from-coffee-brown/30 to-transparent" />

          <p className="text-coffee-cream-muted text-sm sm:text-base leading-relaxed">
            {step.description}
          </p>
        </Card.Content>
      </Card>
    </motion.div>
  );
}

export default function StorySection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-60px 0px" });

  return (
    <section id="story" className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-coffee-dark">
      <div className="max-w-7xl mx-auto">

        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 32 }}
          animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16 sm:mb-20"
        >
          <span className="text-coffee-brown tracking-[0.3em] text-xs sm:text-sm font-semibold uppercase">
            Мастерство
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-coffee-cream mt-3 leading-tight">
            Наш процесс
          </h2>
          <p className="mt-4 text-coffee-cream-muted max-w-xl text-base sm:text-lg leading-relaxed">
            Три этапа. Бесконечная забота. Никаких компромиссов.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {steps.map((step, i) => (
            <StepCard key={step.step} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

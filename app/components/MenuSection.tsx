"use client";

const EASE: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];


import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { Card } from "@heroui/react";

const menuItems = [
  {
    id: 1,
    name: "Obsidian Espresso",
    description: "Двойной шот, тёмная обжарка, бархатная крема",
    price: "290 ₽",
    image: "/menu/1.jpg",
  },
  {
    id: 2,
    name: "Golden Flat White",
    description: "Микропена на ристретто, шёлковая текстура",
    price: "320 ₽",
    image: "/menu/2.jpg",
  },
  {
    id: 3,
    name: "Ethiopian Pour-Over",
    description: "Ноты черники и жасмина, яркое послевкусие",
    price: "390 ₽",
    image: "/menu/3.jpg",
  },
  {
    id: 4,
    name: "Cold Brew Reserve",
    description: "Настаивается 18 часов, шоколад и кедр",
    price: "350 ₽",
    image: "/menu/4.jpg",
  },
  {
    id: 5,
    name: "Honey Cortado",
    description: "Натуральный мёд, эспрессо и молоко 1:1",
    price: "310 ₽",
    image: "/menu/5.jpg",
  },
  {
    id: 6,
    name: "Colombian Cappuccino",
    description: "Ореховое тело, плотная пенка, карамельная сладость",
    price: "330 ₽",
    image: "/menu/6.jpg",
  },
  {
    id: 7,
    name: "Nitro Black",
    description: "Холодный брю на азоте, шёлковый каскад",
    price: "420 ₽",
    image: "/menu/7.jpg",
  },
  {
    id: 8,
    name: "Signature Latte",
    description: "Фирменный бленд, овсяное молоко, светлый тростниковый сахар",
    price: "360 ₽",
    image: "/menu/8.jpg",
  },
];

interface MenuCardProps {
  item: (typeof menuItems)[number];
  index: number;
}

function MenuCard({ item, index }: MenuCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.6,
        delay: (index % 4) * 0.1,
        ease: EASE,
      }}
    >
      <Card
        variant="transparent"
        className="group bg-coffee-card border border-white/5 rounded-none hover:border-coffee-brown/30 cursor-pointer overflow-hidden transition-all duration-500 hover:-translate-y-[3px] hover:shadow-[0_12px_48px_rgba(0,0,0,0.6)]"
      >
        {/* Photo */}
        <div className="relative overflow-hidden" style={{ height: "13rem" }}>
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
            className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
          />
          {/* Dark vignette so price badge is always readable */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

          {/* Price badge */}
          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-3 py-1 border border-coffee-brown/30">
            <span className="text-coffee-brown font-semibold text-xs font-sans tracking-wide">
              {item.price}
            </span>
          </div>

          {/* Bottom fade into card body */}
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-coffee-card to-transparent" />
        </div>

        <Card.Content className="p-4 sm:p-5">
          <h3 className="font-display text-base sm:text-lg font-semibold text-coffee-cream group-hover:text-coffee-brown transition-colors duration-300 leading-tight">
            {item.name}
          </h3>
          <p className="mt-1.5 text-coffee-cream-muted text-xs sm:text-sm leading-snug">
            {item.description}
          </p>
        </Card.Content>
      </Card>
    </motion.div>
  );
}

export default function MenuSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-60px 0px" });

  return (
    <section id="menu" className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-[#161616]">
      <div className="max-w-7xl mx-auto">

        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 32 }}
          animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-12 sm:mb-16"
        >
          <span className="text-coffee-brown tracking-[0.3em] text-xs sm:text-sm font-semibold uppercase">
            Фирменные напитки
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-coffee-cream mt-3 leading-tight">
            Меню
          </h2>
          <p className="mt-4 text-coffee-cream-muted max-w-xl text-base sm:text-lg leading-relaxed">
            Восемь интерпретаций зерна. Каждая доведена до совершенства.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {menuItems.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

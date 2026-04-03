"use client";

const EASE: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];


import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Button } from "@heroui/react";

const DRINK_OPTIONS = [
  "Obsidian Espresso",
  "Golden Flat White",
  "Ethiopian Pour-Over",
  "Cold Brew Reserve",
  "Honey Cortado",
  "Colombian Cappuccino",
  "Nitro Black",
  "Signature Latte",
];

const inputClass =
  "w-full bg-[#111] border border-white/10 text-coffee-cream text-sm px-4 py-3 outline-none hover:border-coffee-brown/40 focus:border-coffee-brown transition-colors duration-200 placeholder:text-white/25";
const labelClass =
  "block text-coffee-cream-muted text-xs tracking-widest uppercase mb-1.5 font-medium";

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px 0px" });

  const [form, setForm] = useState({ name: "", phone: "", drink: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Black Bean — заявка:", form);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 sm:py-32 px-6 sm:px-12 lg:px-24 bg-coffee-dark"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-12 sm:mb-16"
        >
          <span className="text-coffee-brown tracking-[0.3em] text-xs sm:text-sm font-semibold uppercase">
            Посетите нас
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-coffee-cream mt-3 leading-tight">
            Найдите свою чашку
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

          {/* Map / Location */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -32 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="flex flex-col gap-6"
          >
            <a
              href="https://www.google.com/maps/place/Ulitsa+Kotovskogo,+3,+Tomsk,+Tomskaya+oblast',+634034/@56.4556878,84.9662715,18z/data=!4m6!3m5!1s0x4326ecb276f1b259:0xe3c7c245aac88e1e!8m2!3d56.4559308!4d84.967141!16s%2Fg%2F11cpntg6hl?entry=ttu&g_ep=EgoyMDI2MDMzMS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="block group/map"
              aria-label="Открыть на Google Картах"
            >
            <div className="relative h-64 sm:h-80 lg:h-96 border border-white/5 overflow-hidden transition-opacity duration-200 hover:opacity-90">
              {/* Map screenshot */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/map.png"
                alt="Карта — г. Томск, ул. Котовского, 3"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />

              {/* Subtle dark tint so overlay text is readable */}
              <div className="absolute inset-0 bg-black/20" />

              {/* Pulsing location pin — positioned over the building on the map */}
              <div
                className="absolute pointer-events-none"
                style={{ left: "46.7%", top: "40%", transform: "translate(-50%, -50%)" }}
              >
                <div className="relative flex flex-col items-center">
                  {/* Pulse ring */}
                  <div className="absolute -inset-3 rounded-full bg-coffee-brown/30 animate-ping" />
                  {/* Pin head */}
                  <div className="w-5 h-5 bg-coffee-brown rounded-full border-2 border-white shadow-[0_2px_12px_rgba(0,0,0,0.6)] z-10" />
                  {/* Pin stem */}
                  <div className="w-0.5 h-6 bg-coffee-brown/80" />
                  {/* Shadow dot */}
                  <div className="w-4 h-1.5 bg-black/30 rounded-full blur-sm" />
                </div>
              </div>

              {/* Address overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-5">
                <p className="text-coffee-brown font-semibold text-sm tracking-wider uppercase">
                  Black Bean Roastery
                </p>
                <p className="text-coffee-cream/80 text-sm mt-0.5">
                  г. Томск, ул. Котовского, 3
                </p>
                <p className="text-white/40 text-xs mt-1 flex items-center gap-1">
                  <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3 inline" aria-hidden="true">
                    <path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6c0 3.5 4.5 8.5 4.5 8.5s4.5-5 4.5-8.5c0-2.5-2-4.5-4.5-4.5z" stroke="currentColor" strokeWidth="1.2"/>
                    <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
                  </svg>
                  Открыть на Google Картах
                </p>
              </div>
            </div>
            </a>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Режим работы", value: "Пн–Сб: 7:00–19:00" },
                { label: "Воскресенье", value: "8:00–17:00" },
                { label: "Телефон", value: "+7 (495) 226-23-26" },
                { label: "Email", value: "hello@blackbean.ru" },
              ].map((info) => (
                <div key={info.label} className="bg-coffee-card border border-white/5 p-4">
                  <p className="text-coffee-brown text-xs tracking-widest uppercase font-medium mb-1">
                    {info.label}
                  </p>
                  <p className="text-coffee-cream text-sm">{info.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Order form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 32 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            <div className="bg-coffee-card border border-white/5 p-8 sm:p-10 h-full flex flex-col justify-center">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-12"
                >
                  <div className="w-14 h-14 bg-coffee-brown/20 border border-coffee-brown/40 rounded-full flex items-center justify-center mx-auto mb-5">
                    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
                      <path d="M5 13l4 4L19 7" stroke="#8B4513" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl text-coffee-cream font-semibold mb-2">
                    Заявка принята
                  </h3>
                  <p className="text-coffee-cream-muted text-sm max-w-xs mx-auto">
                    Ваш {form.drink || "кофе"} будет готов к приходу.
                    До встречи, {form.name || "друг"}.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", drink: "" }); }}
                    className="mt-8 text-coffee-brown text-sm underline underline-offset-4 hover:text-coffee-brown-light transition-colors cursor-pointer"
                  >
                    Оформить ещё один заказ
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-coffee-cream mb-2">
                    Предзаказ вашей чашки
                  </h3>
                  <p className="text-coffee-cream-muted text-sm mb-8">
                    Пропустите очередь — напиток будет готов к вашему приходу.
                  </p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div>
                      <label htmlFor="name" className={labelClass}>Ваше имя</label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Анна"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelClass}>Номер телефона</label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+7 (999) 000-00-00"
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="drink" className={labelClass}>Предпочитаемый напиток</label>
                      <select
                        id="drink"
                        value={form.drink}
                        onChange={(e) => setForm((f) => ({ ...f, drink: e.target.value }))}
                        required
                        className={`${inputClass} appearance-none cursor-pointer`}
                        style={{
                          backgroundImage:
                            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%238B4513' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")",
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 14px center",
                        }}
                      >
                        <option value="" disabled className="bg-[#1a1a1a]">
                          Выберите напиток
                        </option>
                        {DRINK_OPTIONS.map((d) => (
                          <option key={d} value={d} className="bg-[#1a1a1a]">
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      variant="ghost"
                      className="mt-2 w-full bg-coffee-brown hover:bg-coffee-brown-light text-coffee-cream font-semibold tracking-widest uppercase text-sm py-6 transition-colors duration-300 cursor-pointer rounded-none border-0"
                    >
                      Оформить заказ
                    </Button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

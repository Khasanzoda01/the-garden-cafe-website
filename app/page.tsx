"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Clock,
  MapPin,
  Sparkles,
  Utensils,
  Music,
  PartyPopper,
  Sun,
  Moon,
  Wine,
  Cake,
  Coffee,
  Instagram,
  ChevronDown,
  Calendar,
  Users,
  Mic2,
  Lightbulb,
  Flower2,
  Menu,
} from "lucide-react";
import { ReservationModal } from "./components/ReservationModal";
import { MapEmbed } from "./components/MapEmbed";
import { featuredItems } from "./lib/menuData";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const menuCategories = [
  {
    id: "meat",
    label: "Мясные блюда",
    icon: Utensils,
    image: "/images/3.webp",
    items: [
      { name: "Корейка ягнёнка", desc: "Аджика, кинза", price: "125с" },
      { name: "Стейк Рибай с гарниром", desc: "Руккола, шпинат, томаты черри", price: "190с" },
      { name: "Стейк Томагавк с гарниром", desc: "Соус, томаты черри, руккола", price: "220с" },
      { name: "Филе миньон с грибным соусом", desc: "Грибы, лук, чеснок", price: "165с" },
    ],
  },
  {
    id: "fish",
    label: "Рыба и морепродукты",
    icon: Utensils,
    image: "/images/5.webp",
    items: [
      { name: "Лосось терияки", desc: "Лосось, соус терияки, огурец, греческий йогурт", price: "120с" },
      { name: "Форель с кабачками на углях", desc: "Кабачок, лимон, зелень", price: "195с" },
      { name: "Хрустящие креветки с соусом айоли", price: "115с" },
      { name: "Суп Том Ям с морепродуктами", desc: "Кальмар, мидии, креветки, осьминог", price: "95с" },
    ],
  },
  {
    id: "japanese",
    label: "Японская кухня",
    icon: Utensils,
    image: "/images/7.webp",
    items: [
      { name: "Ролл Филадельфия", price: "75с" },
      { name: "Ролл Бешеный лосось", price: "80с" },
      { name: "Ролл запеченная Филадельфия", price: "78с" },
      { name: "Суши с лососем", price: "38с" },
    ],
  },
  {
    id: "drinks",
    label: "Напитки",
    icon: Wine,
    image: "/images/2.webp",
    items: [
      { name: "The Garden фирменный лимонад", desc: "Яблочный фреш, лимон, мёд, яблоко", price: "90с" },
      { name: "Голубая лагуна безалкогольный", desc: "Лимон, сироп, спрайт", price: "40с" },
      { name: "Капучино", price: "30с" },
      { name: "Милкшейк Сникерс", desc: "Молоко, мороженое, арахисовая паста, карамель, шоколад", price: "45с" },
    ],
  },
];

const journeySteps = [
  {
    time: "12:00",
    title: "Прибытие в сад",
    desc: "Светлый стеклянный зал, зелёные арки и свежий парковый воздух.",
    icon: Sun,
    accent: "from-gc-champagne-300 to-gc-champagne-500",
  },
  {
    time: "15:00",
    title: "Дневной кофе",
    desc: "Десерты, ароматный кофе и уютные разговоры в зелени.",
    icon: Coffee,
    accent: "from-gc-sage-300 to-gc-sage-500",
  },
  {
    time: "18:00",
    title: "Золотой час",
    desc: "Солнце садится, зажигаются первые гирлянды — наступает магия.",
    icon: Sparkles,
    accent: "from-gc-champagne-400 to-amber-500",
  },
  {
    time: "21:00",
    title: "Живая музыка",
    desc: "Лаунж-вечер с живым звуком и яркой атмосферой.",
    icon: Music,
    accent: "from-purple-400 to-fuchsia-500",
  },
  {
    time: "02:00",
    title: "Финал ночи",
    desc: "Последний коктейль, тёплый свет и незабываемые впечатления.",
    icon: Moon,
    accent: "from-indigo-400 to-violet-600",
  },
];

const features = [
  {
    icon: Calendar,
    title: "Корпоративные мероприятия",
    desc: "Полный цикл организации: от банкета до шоу-программы.",
  },
  {
    icon: Users,
    title: "Уютные ужины с командой",
    desc: "Интимная атмосфера, индивидуальное меню и VIP-обслуживание.",
  },
  {
    icon: PartyPopper,
    title: "Масштабные праздники",
    desc: "Новый год, свадьбы, юбилеи — до самой поздней ночи.",
  },
  {
    icon: Mic2,
    title: "Ведущие и артисты",
    desc: "Профессиональные хосты, живые музыканты и DJ.",
  },
  {
    icon: Lightbulb,
    title: "Иммерсивное освещение",
    desc: "Кастомная световая установка под настроение вашего события.",
  },
  {
    icon: Flower2,
    title: "Авторский декор",
    desc: "Цветочные композиции и декор, созданные под вашу концепцию.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Sub-components                                                            */
/* -------------------------------------------------------------------------- */

function FloatingParticles() {
  const [particles, setParticles] = useState<Array<{
    id: number;
    size: number;
    left: number;
    top: number;
    duration: number;
    delay: number;
    opacity: number;
  }> | null>(null);

  useEffect(() => {
    setParticles(
      Array.from({ length: 24 }).map((_, i) => ({
        id: i,
        size: Math.random() * 4 + 2,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: Math.random() * 6 + 5,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.5 + 0.2,
      }))
    );
  }, []);

  if (!particles) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="animate-float-particle absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: `${p.top}%`,
            background:
              "radial-gradient(circle, rgba(201,169,98,0.95) 0%, rgba(201,169,98,0) 70%)",
            opacity: p.opacity,
            ["--float-duration" as string]: `${p.duration}s`,
            ["--float-delay" as string]: `${p.delay}s`,
            filter: "blur(1px)",
          }}
        />
      ))}
    </div>
  );
}

function ScrollBackground() {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastScrollRef = useRef(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const value = docHeight > 0 ? scrollTop / docHeight : 0;
      setProgress(Math.min(1, Math.max(0, value)));
      rafRef.current = null;
    };

    const onScroll = () => {
      const now = performance.now();
      if (now - lastScrollRef.current < 50) return;
      lastScrollRef.current = now;
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const hueShift = 140 + progress * 35; // forest -> teal -> sage-gold dusk

  return (
    <>
      {/* Base deep living gradient */}
      <div
        className="fixed inset-0 -z-30 transition-all duration-75 ease-linear"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, hsl(${hueShift}, 55%, 14%) 0%, #050f0b 55%, #020705 100%)`,
        }}
      />

      {/* Slow moving aurora layer */}
      <div className="animate-aurora fixed -left-1/2 top-0 h-[120%] w-[200%] -z-20 opacity-60">
        <div
          className="h-full w-full blur-3xl"
          style={{
            background: `radial-gradient(ellipse at 30% 20%, rgba(107,158,124,0.25) 0%, transparent 40%),
                           radial-gradient(ellipse at 70% 60%, rgba(201,169,98,0.18) 0%, transparent 35%),
                           radial-gradient(ellipse at 50% 100%, rgba(31,94,72,0.35) 0%, transparent 50%)`,
          }}
        />
      </div>

      {/* Subtle noise texture */}
      <div
        className="fixed inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Top champagne glow */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_50%_-10%,rgba(201,169,98,0.12),transparent_40%)]" />
    </>
  );
}

function SectionReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Navbar({ onReserve }: { onReserve: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 ${
          scrolled
            ? "glass-card rounded-full py-3"
            : "bg-transparent py-2"
        }`}
      >
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-gc-champagne-400/30">
            <Image
              src="/images/logo.jpg"
              alt="The Garden Cafe logo"
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
          <span className="font-serif text-lg font-semibold tracking-wide text-gc-cream-100 sm:text-xl">
            The Garden Cafe
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-white/80 md:flex">
          <a href="#about" className="transition-colors hover:text-gc-champagne-300">
            Атмосфера
          </a>
          <Link href="/menu" className="transition-colors hover:text-gc-champagne-300">
            Меню
          </Link>
          <a href="#journey" className="transition-colors hover:text-gc-champagne-300">
            День в саду
          </a>
          <a href="#contact" className="transition-colors hover:text-gc-champagne-300">
            Контакты
          </a>
        </div>

        <button
          onClick={onReserve}
          className="hidden items-center gap-2 rounded-full bg-gc-champagne-400 px-4 py-2 text-sm font-semibold text-gc-forest-900 shadow-lg shadow-gc-champagne-500/20 transition-transform hover:scale-105 md:inline-flex"
        >
          <Phone className="h-4 w-4" />
          Бронь
        </button>
      </div>
    </nav>
  );
}

function Hero({ onReserve }: { onReserve: () => void }) {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 600], [0, 120]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/2.webp"
          alt="The Garden Cafe interior with garden view"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gc-forest-950/85 via-gc-forest-950/70 to-gc-forest-950/95" />
      </div>

      <FloatingParticles />
      <motion.div
        style={{ y: y1, opacity }}
        className="relative z-10 max-w-5xl"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-gc-champagne-400/30 bg-white/5 px-4 py-2 backdrop-blur-sm"
        >
          <Sparkles className="h-4 w-4 text-gc-champagne-400" />
          <span className="text-sm font-medium tracking-wide text-gc-champagne-300">
            Лаунж / Ресторан
          </span>
          <Sparkles className="h-4 w-4 text-gc-champagne-400" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-8 flex justify-center"
        >
          <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-gc-champagne-400/40 shadow-2xl shadow-gc-champagne-500/20 sm:h-36 sm:w-36">
            <Image
              src="/images/logo.jpg"
              alt="The Garden Cafe logo"
              fill
              className="object-cover"
              sizes="144px"
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl font-bold leading-[1.1] tracking-tight text-gc-cream-100 sm:text-6xl md:text-7xl lg:text-8xl text-glow-gold"
        >
          The Garden Cafe
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-3xl text-balance text-lg font-light leading-relaxed text-white/85 sm:text-xl md:text-2xl"
        >
          Наша новая команда перевернёт ваши представления о вкусах!
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-4 max-w-2xl text-balance text-base italic text-gc-champagne-300/90 sm:text-lg"
        >
          Приходи за атмосферой, оставайся за вкусом.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            onClick={onReserve}
            className="animate-pulse-glow inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-gc-champagne-600 via-gc-champagne-400 to-gc-champagne-500 px-8 py-4 text-base font-bold text-gc-forest-900 shadow-2xl shadow-gc-champagne-500/25 transition-transform hover:scale-105"
          >
            <Phone className="h-5 w-5" />
            Забронировать столик
          </button>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-medium text-white backdrop-blur-sm transition-all hover:border-gc-champagne-400/50 hover:bg-white/10"
          >
            <Menu className="h-5 w-5" />
            Открыть меню
          </Link>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/60 transition-colors hover:text-gc-champagne-400"
      >
        <span className="text-xs font-medium uppercase tracking-widest">Листайте вниз</span>
        <ChevronDown className="h-6 w-6 animate-bounce-soft" />
      </motion.a>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <div className="mb-16 text-center">
            <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gc-champagne-400">
              <MapPin className="h-4 w-4" />
              Парк Ахмади Дониш, Душанбе
            </span>
            <h2 className="font-serif text-4xl font-bold text-gc-cream-100 sm:text-5xl md:text-6xl text-glow-gold">
              Оазис вкуса и света
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-white/70">
              The Garden Cafe — это место, где утренний парк превращается в вечерний лаунж,
              а каждый уголок дышит уютом, зеленью и волшебным светом.
            </p>
          </div>
        </SectionReveal>

        <div className="grid gap-8 md:grid-cols-2">
          <SectionReveal delay={0.1}>
            <div className="glass-card glass-card-hover group relative overflow-hidden rounded-3xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/2.webp"
                  alt="Daytime garden view at The Garden Cafe"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gc-forest-900/80 to-transparent" />
              </div>
              <div className="p-6 md:p-8">
                <div className="mb-4 inline-flex rounded-xl bg-gc-sage-500/15 p-3 text-gc-sage-300">
                  <Sun className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-gc-cream-100">Сад по дню</h3>
                <p className="mt-3 text-white/70">
                  Утром и днём — это тихий зелёный уголок для ланча, кофе и встреч с
                  друзьями. Естественный свет, живые растения и свежий воздух Парка Ахмади Дониш.
                </p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <div className="glass-card glass-card-hover group relative overflow-hidden rounded-3xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/1.webp"
                  alt="Evening lounge interior at The Garden Cafe"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gc-forest-900/80 to-transparent" />
              </div>
              <div className="p-6 md:p-8">
                <div className="mb-4 inline-flex rounded-xl bg-gc-champagne-500/15 p-3 text-gc-champagne-400">
                  <Moon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-gc-cream-100">Лаунж по ночи</h3>
                <p className="mt-3 text-white/70">
                  С наступлением сумерек пространство преображается: мерцают гирлянды,
                  звучит музыка, а вечер превращается в настоящее событие.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>

        <SectionReveal delay={0.1}>
          <div className="mt-20 text-center">
            <h3 className="font-serif text-3xl font-semibold text-gc-cream-100 sm:text-4xl">
              Мероприятия круглый год
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-white/60">
              Корпоративы, уютные ужины и большие праздники — с полным шоу-программой,
              живой музыкой, ведущими и авторским декором.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <SectionReveal key={f.title} delay={0.1 * i}>
              <div className="glass-card glass-card-hover rounded-2xl p-6">
                <div className="mb-4 inline-flex rounded-xl bg-gc-champagne-500/10 p-3 text-gc-champagne-400">
                  <f.icon className="h-6 w-6" />
                </div>
                <h4 className="font-serif text-xl font-semibold text-gc-cream-100">{f.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{f.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  const [activeTab, setActiveTab] = useState(menuCategories[0].id);
  const activeCategory = menuCategories.find((c) => c.id === activeTab)!;

  return (
    <section id="menu" className="relative px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gc-champagne-400">
              <Utensils className="h-4 w-4" />
              Меню
            </span>
            <h2 className="font-serif text-4xl font-bold text-gc-cream-100 sm:text-5xl md:text-6xl text-glow-gold">
              Вкусы сада
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-balance text-white/60">
              Авторские блюда, созданные для особенных вечеров в атмосфере зелени и света.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {menuCategories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-gc-champagne-400 text-gc-forest-900 shadow-lg shadow-gc-champagne-500/20"
                      : "border border-white/10 bg-white/5 text-white/70 backdrop-blur-sm hover:border-gc-champagne-400/40 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </SectionReveal>

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl"
          >
            <Image
              src={activeCategory.image}
              alt={activeCategory.label}
              width={800}
              height={600}
              className="h-full w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gc-forest-900/70 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            key={`${activeTab}-list`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="grid content-center gap-4"
          >
            {activeCategory.items.map((item) => (
              <div
                key={item.name}
                className="glass-card glass-card-hover group relative rounded-2xl p-6"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gc-champagne-400 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-gc-cream-100">{item.name}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">{item.desc}</p>
                  </div>
                  <span className="shrink-0 font-serif text-lg font-semibold text-gc-champagne-300">
                    {item.price}
                  </span>
                </div>
              </div>
            ))}

            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gc-champagne-400/40 bg-gc-champagne-500/10 px-6 py-3 text-sm font-semibold text-gc-champagne-300 transition-all hover:bg-gc-champagne-500/20"
            >
              <Utensils className="h-4 w-4" />
              Полное меню
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function JourneySection() {
  return (
    <section id="journey" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionReveal>
          <div className="mb-16 text-center">
            <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gc-champagne-400">
              <Clock className="h-4 w-4" />
              12:00 — 02:00
            </span>
            <h2 className="font-serif text-4xl font-bold text-gc-cream-100 sm:text-5xl md:text-6xl text-glow-gold">
              День в The Garden Cafe
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-balance text-white/60">
              Прокрутите вниз и следуйте за гостем от первого шага в сад до поздней ночи.
            </p>
          </div>
        </SectionReveal>

        <div className="relative">
          {/* Center timeline line */}
          <div className="absolute bottom-0 left-8 top-0 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          <div className="absolute bottom-0 left-8 top-0 w-px animate-timeline-shimmer md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-16">
            {journeySteps.map((step, i) => {
              const Icon = step.icon;
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.time}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-start gap-8 md:gap-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot on timeline */}
                  <div className="absolute left-8 z-10 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border border-white/10 bg-gc-forest-900 shadow-lg shadow-black/30 md:left-1/2">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${step.accent} text-white shadow-inner`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Spacer for desktop alignment */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Content card */}
                  <div
                    className={`glass-card glass-card-hover w-full rounded-2xl p-6 pl-20 md:w-1/2 md:pl-8 ${
                      isLeft ? "md:pr-16" : "md:pl-16"
                    }`}
                  >
                    <span className="inline-block rounded-lg bg-gc-champagne-500/10 px-3 py-1 text-sm font-bold text-gc-champagne-400">
                      {step.time}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-gc-cream-100">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-white/60">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReservationBanner({ onReserve }: { onReserve: () => void }) {
  return (
    <section id="contact" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-gc-champagne-400/30 bg-gradient-to-br from-gc-forest-900 to-gc-forest-950 p-8 text-center shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-12 md:p-16"
          >
            {/* Decorative glows */}
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-gc-champagne-500/20 blur-[100px]" />
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-gc-sage-500/20 blur-[100px]" />

            <div className="relative z-10">
              <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gc-champagne-400">
                <Phone className="h-4 w-4" />
                Бронирование
              </span>
              <h2 className="font-serif text-3xl font-bold text-gc-cream-100 sm:text-4xl md:text-5xl text-glow-gold">
                Забронируйте столик прямо сейчас
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-white/70">
                Позвоните нам или оставьте заявку — наша команда подберёт идеальное место.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
                <button
                  onClick={onReserve}
                  className="animate-pulse-glow inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-gc-champagne-500 via-gc-champagne-400 to-gc-champagne-500 px-8 py-4 text-xl font-bold text-gc-forest-900 shadow-2xl shadow-gc-champagne-500/30 transition-transform hover:scale-105"
                >
                  <Phone className="h-6 w-6" />
                  946-07-07-07
                </button>
                <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-6 py-4 text-white/80 backdrop-blur-sm">
                  <Clock className="h-5 w-5 text-gc-champagne-400" />
                  <span className="font-medium">12:00 — 02:00</span>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <div className="mt-12">
            <MapEmbed />
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

function StickyReservationBar({ onReserve }: { onReserve: () => void }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-gc-forest-950/95 px-4 py-3 backdrop-blur-lg sm:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-white/50">Бронь</span>
          <span className="font-serif text-base font-bold text-gc-champagne-400">946-07-07-07</span>
        </div>
        <button
          onClick={onReserve}
          className="inline-flex items-center gap-2 rounded-full bg-gc-champagne-400 px-4 py-2 text-sm font-bold text-gc-forest-900"
        >
          <Phone className="h-4 w-4" />
          Бронь
        </button>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-gc-charcoal px-6 pb-24 pt-20 sm:pb-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-gc-champagne-400/30">
                <Image
                  src="/images/logo.jpg"
                  alt="The Garden Cafe logo"
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-gc-cream-100">The Garden Cafe</h3>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
              Премиальный лаунж-ресторан в Парке Ахмади Дониш. Вкус, атмосфера и магия света
              каждый день с 12:00 до 02:00.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gc-champagne-400">
              Контакты
            </h4>
            <ul className="space-y-3 text-white/70">
              <li>
                <a
                  href="tel:+992946070707"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gc-champagne-400"
                >
                  <Phone className="h-4 w-4" />
                  +992 (94) 607-07-07
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-gc-champagne-400" />
                Ежедневно: 12:00 — 02:00
              </li>
              <li>
                <a
                  href="https://instagram.com/thegardencafe.tj"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gc-champagne-400"
                >
                  <Instagram className="h-4 w-4" />
                  @thegardencafe.tj
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gc-champagne-400">
              Локация
            </h4>
            <a
              href="https://maps.google.com/maps?q=The+Garden+Cafe,Ahmadi+Donish+Park,Dushanbe,Tajikistan"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-start gap-2 text-white/70 transition-colors hover:text-gc-champagne-400"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Парк Ахмади Дониш, Душанбе, Таджикистан</span>
            </a>
            <p className="mt-3 text-xs text-white/40">
              Координаты: 38.5763° N, 68.7864° E
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} The Garden Cafe. Все права защищены.</p>
          <div className="flex gap-6">
            <a href="#about" className="transition-colors hover:text-gc-champagne-400">
              Атмосфера
            </a>
            <Link href="/menu" className="transition-colors hover:text-gc-champagne-400">
              Меню
            </Link>
            <a href="#journey" className="transition-colors hover:text-gc-champagne-400">
              День в саду
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main Page                                                                 */
/* -------------------------------------------------------------------------- */

export default function LandingPage() {
  const [reservationOpen, setReservationOpen] = useState(false);

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <ScrollBackground />
      <Navbar onReserve={() => setReservationOpen(true)} />
      <Hero onReserve={() => setReservationOpen(true)} />
      <AboutSection />
      <MenuSection />
      <JourneySection />
      <ReservationBanner onReserve={() => setReservationOpen(true)} />
      <Footer />
      <StickyReservationBar onReserve={() => setReservationOpen(true)} />

      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />
    </main>
  );
}

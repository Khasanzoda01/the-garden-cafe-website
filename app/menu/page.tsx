"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  Clock,
  MapPin,
  Instagram,
  ArrowLeft,
  Search,
  X,
} from "lucide-react";
import { ReservationModal } from "../components/ReservationModal";
import { fullMenu, MenuItem } from "../lib/menuData";

function MenuNavbar({ onReserve }: { onReserve: () => void }) {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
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
          scrolled ? "glass-card rounded-full py-3" : "bg-transparent py-2"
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

        <button
          onClick={onReserve}
          className="inline-flex items-center gap-2 rounded-full bg-gc-champagne-400 px-4 py-2 text-sm font-semibold text-gc-forest-900 shadow-lg shadow-gc-champagne-500/20 transition-transform hover:scale-105"
        >
          <Phone className="h-4 w-4" />
          Бронь
        </button>
      </div>
    </nav>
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
    <footer className="relative border-t border-white/10 bg-gc-charcoal px-6 pb-24 pt-16 sm:pb-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <div className="relative h-16 w-16 overflow-hidden rounded-full border border-gc-champagne-400/30">
            <Image
              src="/images/logo.jpg"
              alt="The Garden Cafe logo"
              fill
              className="object-cover"
              sizes="64px"
            />
          </div>
          <h3 className="mt-4 font-serif text-2xl font-semibold text-gc-cream-100">The Garden Cafe</h3>
          <p className="mt-2 max-w-md text-sm text-white/50">
            Парк Ахмади Дониш, Душанбе. Ежедневно с 12:00 до 02:00.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+992946070707"
              className="inline-flex items-center gap-2 rounded-full bg-gc-champagne-400 px-5 py-2.5 text-sm font-bold text-gc-forest-900"
            >
              <Phone className="h-4 w-4" />
              946-07-07-07
            </a>
            <a
              href="https://instagram.com/thegardencafe.tj"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-white/70 transition-colors hover:text-gc-champagne-400"
            >
              <Instagram className="h-4 w-4" />
              @thegardencafe.tj
            </a>
            <a
              href="https://maps.google.com/maps?q=The+Garden+Cafe,Ahmadi+Donish+Park,Dushanbe,Tajikistan"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-white/70 transition-colors hover:text-gc-champagne-400"
            >
              <MapPin className="h-4 w-4" />
              На карте
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} The Garden Cafe. Все права защищены.</p>
          <Link href="/" className="inline-flex items-center gap-1 transition-colors hover:text-gc-champagne-400">
            <ArrowLeft className="h-3 w-3" />
            На главную
          </Link>
        </div>
      </div>
    </footer>
  );
}

function MenuItemRow({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, delay: index * 0.02 }}
      className="group flex items-baseline justify-between gap-4 border-b border-white/5 py-4 transition-colors hover:border-gc-champagne-400/20"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-serif text-base font-medium text-gc-cream-100 transition-colors group-hover:text-gc-champagne-300 sm:text-lg">
            {item.name}
          </span>
          {item.popular && (
            <span className="inline-flex items-center gap-1 rounded-full border border-gc-champagne-400/40 bg-gradient-to-r from-gc-champagne-400/20 to-gc-champagne-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-gc-champagne-300 shadow-[0_0_12px_rgba(207,181,145,0.15)]">
              <span className="h-1 w-1 animate-pulse rounded-full bg-gc-champagne-400" />
              Hit
            </span>
          )}
        </div>
        {item.description && (
          <p className="mt-1 text-sm leading-snug text-white/45">{item.description}</p>
        )}
      </div>
      <span className="shrink-0 whitespace-nowrap font-serif text-base font-semibold text-gc-champagne-400 sm:text-lg">
        {item.price}
      </span>
    </motion.div>
  );
}

function CategorySection({
  category,
  searchQuery,
}: {
  category: (typeof fullMenu)[number];
  searchQuery: string;
}) {
  const filteredSubcategories = useMemo(() => {
    if (!searchQuery.trim()) return category.subcategories;
    const q = searchQuery.toLowerCase();
    return category.subcategories
      .map((sub) => ({
        ...sub,
        items: sub.items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            (item.description?.toLowerCase() || "").includes(q)
        ),
      }))
      .filter((sub) => sub.items.length > 0);
  }, [category, searchQuery]);

  if (filteredSubcategories.length === 0) return null;

  return (
    <section id={category.id} className="scroll-mt-36 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <h2 className="font-display text-5xl font-normal uppercase leading-tight tracking-[0.12em] text-gc-cream-100 sm:text-6xl md:text-7xl text-glow-gold">
            {category.label}
          </h2>
          <div className="mx-auto mt-8 flex items-center justify-center gap-5">
            <span className="h-px w-16 bg-gc-champagne-400/40" />
            <span className="inline-block h-2 w-2 rotate-45 bg-gc-champagne-400" />
            <span className="h-px w-16 bg-gc-champagne-400/40" />
          </div>
          {category.subtitle && (
            <p className="mx-auto mt-5 max-w-xl text-sm text-white/50">{category.subtitle}</p>
          )}
        </div>

        <div className="space-y-16">
          {filteredSubcategories.map((sub) => (
            <div key={sub.name} className="pt-4">
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-white/10" />
                <h3 className="text-center text-base font-semibold uppercase tracking-[0.3em] text-gc-champagne-400">
                  {sub.name}
                </h3>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent via-white/10 to-white/10" />
              </div>
              <div className="divide-y divide-white/5">
                {sub.items.map((item, i) => (
                  <MenuItemRow key={item.name} item={item} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MenuPage() {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(fullMenu[0].id);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMenu = useMemo(() => {
    if (!searchQuery.trim()) return fullMenu;
    const q = searchQuery.toLowerCase();
    return fullMenu
      .map((cat) => ({
        ...cat,
        subcategories: cat.subcategories
          .map((sub) => ({
            ...sub,
            items: sub.items.filter(
              (item) =>
                item.name.toLowerCase().includes(q) ||
                (item.description?.toLowerCase() || "").includes(q)
            ),
          }))
          .filter((sub) => sub.items.length > 0),
      }))
      .filter((cat) => cat.subcategories.length > 0);
  }, [searchQuery]);

  const totalItems = useMemo(
    () =>
      fullMenu.reduce(
        (acc, cat) => acc + cat.subcategories.reduce((subAcc, sub) => subAcc + sub.items.length, 0),
        0
      ),
    []
  );

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-gc-forest-950">
      <MenuNavbar onReserve={() => setReservationOpen(true)} />

      {/* Hero */}
      <section className="relative flex min-h-[45vh] flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/1.webp"
            alt="The Garden Cafe interior"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gc-forest-950/90 via-gc-forest-950/80 to-gc-forest-950" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-3xl"
        >
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur-sm transition-colors hover:text-gc-champagne-400"
          >
            <ArrowLeft className="h-4 w-4" />
            На главную
          </Link>

          <h1 className="font-serif text-4xl font-bold text-gc-cream-100 sm:text-5xl md:text-6xl text-glow-gold">
            Меню
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-balance text-lg text-white/70">
            {totalItems} позиций от салатов и стейков до коктейлей и десертов
          </p>
        </motion.div>
      </section>

      {/* Sticky category nav */}
      <section className="sticky top-[72px] z-40 border-b border-white/10 bg-gc-forest-950/95 px-6 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl justify-center">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide md:pb-0">
            {fullMenu.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    document.getElementById(cat.id)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-gc-champagne-400 text-gc-forest-900"
                      : "border border-white/10 bg-white/5 text-white/70 hover:border-gc-champagne-400/40 hover:text-white"
                  }`}
                >
                  {cat.label.split(" ")[0]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Sections */}
      <div className="relative">
        {filteredMenu.length > 0 ? (
          filteredMenu.map((category, index) => (
            <div key={category.id}>
              <CategorySection category={category} searchQuery={searchQuery} />
              {index < filteredMenu.length - 1 && (
                <div className="mx-auto max-w-xs px-6 py-8">
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-gc-champagne-400/30 to-transparent" />
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
            <Search className="mb-4 h-12 w-12 text-white/20" />
            <h3 className="font-serif text-xl text-gc-cream-100">Ничего не найдено</h3>
            <p className="mt-2 text-white/50">Попробуйте другой запрос</p>
            <button
              onClick={() => setSearchQuery("")}
              className="mt-4 rounded-full bg-gc-champagne-400 px-5 py-2 text-sm font-semibold text-gc-forest-900"
            >
              Сбросить поиск
            </button>
          </div>
        )}
      </div>

      {/* Call to action */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl rounded-[2.5rem] border border-gc-champagne-400/30 bg-gradient-to-br from-gc-forest-900 to-gc-forest-950 p-8 text-center shadow-2xl sm:p-12">
          <h2 className="font-serif text-3xl font-bold text-gc-cream-100 sm:text-4xl">
            Забронируйте столик
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Мы ждём вас в Парке Ахмади Дониш. Работаем ежедневно с 12:00 до 02:00.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={() => setReservationOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gc-champagne-400 px-8 py-4 text-base font-bold text-gc-forest-900 shadow-lg shadow-gc-champagne-500/20 transition-transform hover:scale-105"
            >
              <Phone className="h-5 w-5" />
              Забронировать
            </button>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-4 text-white/80">
              <Clock className="h-5 w-5 text-gc-champagne-400" />
              12:00 — 02:00
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyReservationBar onReserve={() => setReservationOpen(true)} />

      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />
    </main>
  );
}

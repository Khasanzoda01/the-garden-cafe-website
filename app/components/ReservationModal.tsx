"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, Calendar, Clock, Users, User, MessageSquare, CheckCircle } from "lucide-react";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    requests: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Введите имя";
    if (!formData.phone.trim()) newErrors.phone = "Введите номер телефона";
    if (!formData.date) newErrors.date = "Выберите дату";
    if (!formData.time) newErrors.time = "Выберите время";
    if (!formData.guests || Number(formData.guests) < 1) newErrors.guests = "Минимум 1 гость";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    // Simulate submission since this is a static export without a backend.
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsLoading(false);
    setSubmitted(true);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const reset = () => {
    setFormData({
      name: "",
      phone: "",
      date: "",
      time: "",
      guests: "2",
      requests: "",
    });
    setErrors({});
    setSubmitted(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  // Lock body scroll when open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-gc-forest-950/80 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-gc-champagne-400/20 bg-gc-forest-900 shadow-2xl"
          >
            {/* Header */}
            <div className="relative border-b border-white/10 px-6 py-5">
              <h3 className="font-serif text-2xl font-semibold text-gc-cream-100">
                Бронирование столика
              </h3>
              <p className="mt-1 text-sm text-white/50">
                Заполните форму — мы свяжемся с вами для подтверждения.
              </p>
              <button
                onClick={handleClose}
                className="absolute right-4 top-4 rounded-full p-2 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-8 text-center"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gc-sage-500/20 text-gc-sage-300">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h4 className="font-serif text-xl font-semibold text-gc-cream-100">
                    Заявка принята!
                  </h4>
                  <p className="mt-2 text-white/60">
                    Мы позвоним вам в ближайшее время для подтверждения брони.
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-6 rounded-full bg-gc-champagne-400 px-6 py-2 text-sm font-semibold text-gc-forest-900 transition-transform hover:scale-105"
                  >
                    Закрыть
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label className="flex items-center gap-1.5 text-xs font-medium text-gc-champagne-300">
                        <User className="h-3.5 w-3.5" />
                        Имя
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="Ваше имя"
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all focus:border-gc-champagne-400/50 focus:bg-white/10"
                      />
                      {errors.name && (
                        <span className="text-xs text-red-400">{errors.name}</span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="flex items-center gap-1.5 text-xs font-medium text-gc-champagne-300">
                        <Phone className="h-3.5 w-3.5" />
                        Телефон
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+992 (__) ___-__-__"
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all focus:border-gc-champagne-400/50 focus:bg-white/10"
                      />
                      {errors.phone && (
                        <span className="text-xs text-red-400">{errors.phone}</span>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-1">
                      <label className="flex items-center gap-1.5 text-xs font-medium text-gc-champagne-300">
                        <Calendar className="h-3.5 w-3.5" />
                        Дата
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleChange("date", e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all focus:border-gc-champagne-400/50 focus:bg-white/10"
                      />
                      {errors.date && (
                        <span className="text-xs text-red-400">{errors.date}</span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="flex items-center gap-1.5 text-xs font-medium text-gc-champagne-300">
                        <Clock className="h-3.5 w-3.5" />
                        Время
                      </label>
                      <select
                        value={formData.time}
                        onChange={(e) => handleChange("time", e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all focus:border-gc-champagne-400/50 focus:bg-white/10"
                      >
                        <option value="" className="bg-gc-forest-900">Выберите</option>
                        {[
                          "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
                          "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
                          "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
                          "21:00", "21:30", "22:00", "22:30", "23:00", "23:30",
                          "00:00", "00:30", "01:00", "01:30",
                        ].map((t) => (
                          <option key={t} value={t} className="bg-gc-forest-900">{t}</option>
                        ))}
                      </select>
                      {errors.time && (
                        <span className="text-xs text-red-400">{errors.time}</span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="flex items-center gap-1.5 text-xs font-medium text-gc-champagne-300">
                        <Users className="h-3.5 w-3.5" />
                        Гости
                      </label>
                      <select
                        value={formData.guests}
                        onChange={(e) => handleChange("guests", e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all focus:border-gc-champagne-400/50 focus:bg-white/10"
                      >
                        {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n} className="bg-gc-forest-900">
                            {n} {n === 1 ? "гость" : n < 5 ? "гостя" : "гостей"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="flex items-center gap-1.5 text-xs font-medium text-gc-champagne-300">
                      <MessageSquare className="h-3.5 w-3.5" />
                      Особые пожелания
                    </label>
                    <textarea
                      value={formData.requests}
                      onChange={(e) => handleChange("requests", e.target.value)}
                      placeholder="Например: стол у окна, день рождения, аллергии..."
                      rows={3}
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all focus:border-gc-champagne-400/50 focus:bg-white/10"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full rounded-full bg-gradient-to-r from-gc-champagne-500 via-gc-champagne-400 to-gc-champagne-500 py-3.5 text-base font-bold text-gc-forest-900 shadow-lg shadow-gc-champagne-500/20 transition-transform hover:scale-[1.02] disabled:opacity-70"
                  >
                    {isLoading ? "Отправка..." : "Отправить заявку"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

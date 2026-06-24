"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";
import { type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";
import LanguageSwitcher from "@/components/shared/LanguageSwitcher";

const NAV_LINKS = [
  { label: { uz: "Imkoniyatlar", en: "Features", ar: "المميزات" }, href: "#features" },
  { label: { uz: "Narxlar", en: "Pricing", ar: "الأسعار" }, href: "#pricing" },
  { label: { uz: "FAQ", en: "FAQ", ar: "الأسئلة" }, href: "#faq" },
];

const CTA_LABEL = { uz: "Demo Ko'rish", en: "View Demo", ar: "مشاهدة العرض" };

export default function Navbar() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "glass border-b border-white/5 shadow-xl shadow-black/20"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={`/${lang}`} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-[0_0_16px_rgba(245,158,11,0.5)] group-hover:shadow-[0_0_24px_rgba(245,158,11,0.7)] transition-shadow">
              <Zap className="w-4 h-4 text-black fill-black" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-white text-base tracking-tight">Yanchar</span>
              <span className="text-[10px] text-brand-400 font-medium tracking-widest uppercase">Mega Tahlil</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-surface-400 hover:text-white transition-colors text-sm font-medium relative group"
              >
                {link.label[lang] || link.label.uz}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-brand-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2">
            {/* Language switcher */}
            <LanguageSwitcher align="right" />

            {/* CTA */}
            <Link
              href={`/${lang}/login`}
              className="relative overflow-hidden shine-effect px-4 py-2 bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-[0_0_24px_rgba(245,158,11,0.45)] active:scale-95"
            >
              {CTA_LABEL[lang] || CTA_LABEL.uz}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-surface-400 hover:text-white p-2 rounded-lg hover:bg-surface-800 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/5 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-surface-400 hover:text-white hover:bg-surface-800 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
                >
                  {link.label[lang] || link.label.uz}
                </a>
              ))}
              <div className="pt-3 border-t border-surface-800 flex items-center gap-2">
                <LanguageSwitcher mode="row" />
                <Link
                  href={`/${lang}/login`}
                  className="ms-auto px-4 py-1.5 bg-brand-500 text-black font-semibold text-sm rounded-lg"
                >
                  {CTA_LABEL[lang] || CTA_LABEL.uz}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

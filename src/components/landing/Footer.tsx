"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Zap, Globe, Mail, Phone } from "lucide-react";
import type { Locale } from "@/i18n/config";

const FOOTER_DATA = {
  uz: {
    tagline: "Retail biznesingiz uchun zamonaviy tizim",
    links: {
      product: { label: "Mahsulot", items: [{ label: "Imkoniyatlar", href: "#features" }, { label: "Narxlar", href: "#pricing" }, { label: "Demo", href: "/uz/login" }, { label: "Changelog", href: "#" }] },
      company: { label: "Kompaniya", items: [{ label: "Biz haqimizda", href: "#" }, { label: "Blog", href: "#" }, { label: "Ish o'rinlari", href: "#" }, { label: "Bog'lanish", href: "#" }] },
      legal: { label: "Huquqiy", items: [{ label: "Maxfiylik", href: "#" }, { label: "Shartlar", href: "#" }, { label: "Cookie", href: "#" }] },
    },
    rights: "Barcha huquqlar himoyalangan",
  },
  en: {
    tagline: "A modern system for your retail business",
    links: {
      product: { label: "Product", items: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }, { label: "Demo", href: "/en/login" }, { label: "Changelog", href: "#" }] },
      company: { label: "Company", items: [{ label: "About us", href: "#" }, { label: "Blog", href: "#" }, { label: "Careers", href: "#" }, { label: "Contact", href: "#" }] },
      legal: { label: "Legal", items: [{ label: "Privacy", href: "#" }, { label: "Terms", href: "#" }, { label: "Cookies", href: "#" }] },
    },
    rights: "All rights reserved",
  },
  ar: {
    tagline: "نظام حديث لأعمال البيع بالتجزئة",
    links: {
      product: { label: "المنتج", items: [{ label: "المميزات", href: "#features" }, { label: "الأسعار", href: "#pricing" }, { label: "العرض التجريبي", href: "/ar/login" }, { label: "التغييرات", href: "#" }] },
      company: { label: "الشركة", items: [{ label: "من نحن", href: "#" }, { label: "المدونة", href: "#" }, { label: "الوظائف", href: "#" }, { label: "تواصل معنا", href: "#" }] },
      legal: { label: "قانوني", items: [{ label: "الخصوصية", href: "#" }, { label: "الشروط", href: "#" }, { label: "ملفات تعريف الارتباط", href: "#" }] },
    },
    rights: "جميع الحقوق محفوظة",
  },
};

export default function Footer() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";
  const data = FOOTER_DATA[lang] || FOOTER_DATA.uz;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-surface-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href={`/${lang}`} className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-[0_0_16px_rgba(245,158,11,0.4)]">
                <Zap className="w-4 h-4 text-black fill-black" />
              </div>
              <div className="leading-none">
                <div className="font-bold text-white">Yanchar</div>
                <div className="text-[9px] text-brand-400 tracking-widest uppercase">Mega Tahlil</div>
              </div>
            </Link>
            <p className="text-surface-500 text-sm leading-relaxed max-w-xs">{data.tagline}</p>
            <div className="flex items-center gap-3 mt-5">
              {[Globe, Mail, Phone].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-lg border border-white/8 flex items-center justify-center text-surface-500 hover:text-white hover:border-white/20 hover:bg-surface-800 transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.values(data.links).map((col, i) => (
            <div key={i}>
              <h4 className="text-white font-semibold text-sm mb-4">{col.label}</h4>
              <ul className="space-y-2.5">
                {col.items.map((item, j) => (
                  <li key={j}>
                    <a
                      href={item.href}
                      className="text-surface-500 hover:text-surface-300 text-sm transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-surface-600 text-sm">
            © {year} Yanchar Mega Tahlil. {data.rights}.
          </p>
          <div className="flex items-center gap-1.5 text-surface-600 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}

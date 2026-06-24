"use client";

import { useState } from "react";
import { usePathname, useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, ChevronDown, Check } from "lucide-react";
import { locales, localeNames, localeFlags, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

interface Props {
  /** "dropdown" (default) yoki "row" (mobile uchun) */
  mode?: "dropdown" | "row";
  align?: "left" | "right";
}

export default function LanguageSwitcher({ mode = "dropdown", align = "right" }: Props) {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const switchTo = (newLocale: Locale) => {
    if (newLocale === lang) { setOpen(false); return; }
    // /uz/dashboard/... → /en/dashboard/...
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
    setOpen(false);
  };

  if (mode === "row") {
    return (
      <div className="flex items-center gap-1">
        {locales.map((l) => (
          <button
            key={l}
            onClick={() => switchTo(l)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all",
              l === lang
                ? "bg-brand-500/15 text-brand-400 font-medium"
                : "text-surface-400 hover:bg-surface-800 hover:text-white"
            )}
          >
            <span>{localeFlags[l]}</span>
            <span className="uppercase text-xs font-medium">{l}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className="flex items-center gap-1.5 text-surface-400 hover:text-white text-sm px-2.5 py-1.5 rounded-lg hover:bg-surface-800 transition-all"
      >
        <Globe className="w-3.5 h-3.5" />
        <span className="text-base leading-none">{localeFlags[lang]}</span>
        <span className="uppercase text-xs font-medium hidden sm:block">{lang}</span>
        <ChevronDown className={cn("w-3 h-3 transition-transform", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "absolute top-full mt-2 glass rounded-xl border border-white/10 p-1 min-w-[160px] shadow-2xl z-[60]",
              align === "right" ? "right-0" : "left-0"
            )}
          >
            <div className="px-3 py-1.5 border-b border-white/5 mb-1">
              <span className="text-surface-600 text-[10px] uppercase tracking-wider font-medium">Til tanlash</span>
            </div>
            {locales.map((l) => (
              <button
                key={l}
                onMouseDown={() => switchTo(l)}
                className={cn(
                  "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                  l === lang
                    ? "bg-brand-500/15 text-brand-400 font-medium"
                    : "text-surface-400 hover:text-white hover:bg-surface-800"
                )}
              >
                <span className="text-base leading-none">{localeFlags[l]}</span>
                <span className="flex-1 text-start">{localeNames[l]}</span>
                {l === lang && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

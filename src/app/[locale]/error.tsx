"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

const T = {
  title:   { uz: "Xatolik yuz berdi",                          en: "Something went wrong",                          ar: "حدث خطأ" },
  desc:    { uz: "Sahifani yuklashda muammo yuz berdi. Qayta urinib ko'ring.", en: "There was a problem loading the page. Please try again.", ar: "حدث خطأ أثناء تحميل الصفحة. يرجى المحاولة مرة أخرى." },
  retry:   { uz: "Qayta urinish",                              en: "Try again",                                     ar: "حاول مجدداً" },
  home:    { uz: "Bosh sahifa",                                en: "Home",                                          ar: "الرئيسية" },
  code:    { uz: "Kod:",                                       en: "Code:",                                         ar: "الرمز:" },
};

type Lang = "uz" | "en" | "ar";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const locale = (pathname?.split("/")?.[1] as Lang) || "en";
  const lang: Lang = ["uz", "en", "ar"].includes(locale) ? locale : "en";

  useEffect(() => {
    console.error("[Yanchar Error]", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-surface-950 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-6 max-w-md"
      >
        <div className="w-20 h-20 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-10 h-10 text-red-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">{T.title[lang]}</h1>
          <p className="text-surface-400 text-sm leading-relaxed">{T.desc[lang]}</p>
          {error.digest && (
            <p className="text-surface-600 text-xs mt-2 font-mono">
              {T.code[lang]} {error.digest}
            </p>
          )}
        </div>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={reset}
            className="flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm rounded-xl transition-all hover:scale-105"
          >
            <RefreshCw className="w-4 h-4" />
            {T.retry[lang]}
          </button>
          <Link
            href={`/${lang}`}
            className="flex items-center gap-2 px-5 py-2.5 border border-white/10 text-surface-400 hover:text-white text-sm rounded-xl transition-colors"
          >
            <Home className="w-4 h-4" />
            {T.home[lang]}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

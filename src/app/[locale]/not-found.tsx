"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Zap, Search, ArrowLeft } from "lucide-react";
import type { Locale } from "@/i18n/config";

const T = {
  title:   { uz: "Sahifa topilmadi",                                                        en: "Page not found",                                                          ar: "الصفحة غير موجودة" },
  desc:    { uz: "Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan. URL manzilni tekshiring.", en: "The page you're looking for doesn't exist or has been moved. Check the URL.", ar: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها. تحقق من العنوان." },
  back:    { uz: "Bosh sahifaga qaytish",                                                   en: "Back to home",                                                            ar: "العودة إلى الرئيسية" },
  login:   { uz: "Kirish",                                                                  en: "Login",                                                                   ar: "تسجيل الدخول" },
};

type Lang = "uz" | "en" | "ar";

export default function LocaleNotFound() {
  const params = useParams<{ locale?: Locale }>();
  const locale = params?.locale as Lang | undefined;
  const lang: Lang = locale && ["uz", "en", "ar"].includes(locale) ? locale : "en";

  return (
    <div className="min-h-screen bg-surface-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="space-y-8 max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center shadow-[0_0_24px_rgba(245,158,11,0.4)]">
            <Zap className="w-5 h-5 text-black fill-black" />
          </div>
          <div className="text-start">
            <div className="font-bold text-white text-lg leading-none">Yanchar</div>
            <div className="text-[10px] text-brand-400 tracking-widest uppercase">Mega Tahlil</div>
          </div>
        </div>

        {/* 404 */}
        <div className="relative">
          <div className="text-[120px] font-black text-surface-800 leading-none select-none">404</div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
              <Search className="w-8 h-8 text-brand-400" />
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-white mb-3">{T.title[lang]}</h1>
          <p className="text-surface-400 text-sm leading-relaxed">{T.desc[lang]}</p>
        </div>

        <div className="flex items-center justify-center gap-3">
          <Link
            href={`/${lang}/landing`}
            className="flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm rounded-xl transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(245,158,11,0.35)]"
          >
            <ArrowLeft className="w-4 h-4" />
            {T.back[lang]}
          </Link>
          <Link
            href={`/${lang}/login`}
            className="px-5 py-2.5 border border-white/10 text-surface-400 hover:text-white text-sm rounded-xl transition-colors"
          >
            {T.login[lang]}
          </Link>
        </div>
      </div>
    </div>
  );
}

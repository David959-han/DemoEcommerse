import Link from "next/link";
import { headers } from "next/headers";
import { Zap, Search, ArrowLeft } from "lucide-react";

const T = {
  title:   { uz: "Sahifa topilmadi",                                                        en: "Page not found",                                                          ar: "الصفحة غير موجودة" },
  desc:    { uz: "Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan.",                  en: "The page you're looking for doesn't exist or has been moved.",            ar: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها." },
  back:    { uz: "Bosh sahifaga qaytish",                                                   en: "Back to home",                                                            ar: "العودة إلى الرئيسية" },
  login:   { uz: "Kirish",                                                                  en: "Login",                                                                   ar: "تسجيل الدخول" },
};

type Lang = "uz" | "en" | "ar";

function detectLocale(): Lang {
  try {
    const headersList = headers();
    const referer = headersList.get("referer") || "";
    const nextUrl = headersList.get("x-invoke-path") || headersList.get("next-url") || referer;
    const segment = nextUrl.split("/").find((s) => ["uz", "en", "ar"].includes(s));
    if (segment) return segment as Lang;
  } catch {
    // headers() not available in this context — default to "en"
  }
  return "en";
}

export default function GlobalNotFound() {
  const lang = detectLocale();
  const isRtl = lang === "ar";

  return (
    <html lang={lang} dir={isRtl ? "rtl" : "ltr"}>
      <body className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center p-6 text-center font-sans">
        <div className="space-y-8 max-w-md">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-black fill-black" />
            </div>
            <div className="text-start">
              <div className="font-bold text-white text-lg leading-none">Yanchar</div>
              <div className="text-[10px] text-brand-500 tracking-widest uppercase">Mega Tahlil</div>
            </div>
          </div>

          {/* 404 */}
          <div className="text-[120px] font-black text-zinc-800 leading-none select-none">404</div>

          <div>
            <h1 className="text-2xl font-bold text-white mb-3">{T.title[lang]}</h1>
            <p className="text-zinc-400 text-sm leading-relaxed">{T.desc[lang]}</p>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Link
              href={`/${lang}/landing`}
              className="flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-black font-semibold text-sm rounded-xl transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {T.back[lang]}
            </Link>
            <Link
              href={`/${lang}/login`}
              className="px-5 py-2.5 border border-white/10 text-zinc-400 hover:text-white text-sm rounded-xl transition-colors"
            >
              {T.login[lang]}
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}

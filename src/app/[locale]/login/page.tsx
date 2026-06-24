import type { Metadata } from "next";
import { Zap, ShoppingCart, BarChart3, Package, Users, Shield } from "lucide-react";
import LoginForm from "@/components/auth/LoginForm";
import LanguageSwitcher from "@/components/shared/LanguageSwitcher";

export const metadata: Metadata = {
  title: "Kirish — Yanchar Mega Tahlil",
  description: "Yanchar tizimiga kirish. Demo: director@yanchar.uz / demo123",
};

const FEATURES = [
  { icon: ShoppingCart, label: "POS Terminal — tezkor kassa" },
  { icon: Package, label: "Ombor — real-time tovar hisobi" },
  { icon: Users, label: "CRM — mijozlar va bonus tizimi" },
  { icon: BarChart3, label: "Hisobotlar — tahlil va P&L" },
  { icon: Shield, label: "Xavfsiz — SSL + kunlik backup" },
];

export default function LoginPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left panel — brand */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-surface-900 border-r border-white/5 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-brand-500/8 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center shadow-[0_0_24px_rgba(245,158,11,0.45)]">
            <Zap className="w-5 h-5 text-black fill-black" />
          </div>
          <div>
            <div className="font-bold text-white text-lg leading-none">Yanchar</div>
            <div className="text-[10px] text-brand-400 tracking-widest uppercase mt-0.5">Mega Tahlil</div>
          </div>
        </div>

        {/* Center content */}
        <div className="relative space-y-8">
          <div>
            <h2 className="text-4xl font-bold text-white leading-tight mb-3">
              Do'koningizni{" "}
              <span className="gradient-text">raqamli</span>{" "}
              boshqaring
            </h2>
            <p className="text-surface-400 text-base leading-relaxed">
              Kassa, ombor, mijozlar — hamma narsa bitta platformada.
            </p>
          </div>

          {/* Feature list */}
          <ul className="space-y-3">
            {FEATURES.map((f, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-brand-500/15 border border-brand-500/25 flex items-center justify-center shrink-0">
                  <f.icon className="w-3.5 h-3.5 text-brand-400" />
                </div>
                <span className="text-surface-300 text-sm">{f.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom stats */}
        <div className="relative grid grid-cols-3 gap-4">
          {[
            { value: "500+", label: "Do'kon" },
            { value: "2M+", label: "Tranzaksiya" },
            { value: "99.9%", label: "Uptime" },
          ].map((s, i) => (
            <div key={i} className="text-center p-3 rounded-xl bg-surface-800/50 border border-white/5">
              <div className="text-xl font-bold text-brand-400 font-mono">{s.value}</div>
              <div className="text-surface-500 text-xs mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-12 relative">
        <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
        {/* Lang switcher top-right */}
        <div className="absolute top-4 right-4 z-10">
          <LanguageSwitcher align="right" />
        </div>
        <div className="relative w-full">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}

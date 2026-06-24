"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Zap, ArrowRight, ShieldCheck } from "lucide-react";
import { useAuthStore } from "@/lib/store/authStore";
import { ROLE_LABELS, ROLE_COLORS, ROLE_ICONS, type UserRole } from "@/lib/types/auth";
import { cn } from "@/lib/utils";
import usersData from "@/data/users.json";
import type { Locale } from "@/i18n/config";

const DEMO_ROLES: UserRole[] = ["director", "manager", "cashier", "storekeeper"];

const CONTENT = {
  uz: {
    title: "Tizimga kirish",
    email: "Email manzil",
    password: "Parol",
    submit: "Kirish",
    demo_hint: "Tezkor kirish — rol tanlang:",
    error: "Email yoki parol noto'g'ri",
    loading: "Tekshirilmoqda...",
    show: "Ko'rsatish",
    hide: "Yashirish",
    desc_director: "Barcha huquqlar",
    desc_manager: "Filial boshqaruvi",
    desc_cashier: "Faqat kassa",
    desc_storekeeper: "Ombor boshqaruvi",
  },
  en: {
    title: "Sign in",
    email: "Email address",
    password: "Password",
    submit: "Sign in",
    demo_hint: "Quick access — select role:",
    error: "Invalid email or password",
    loading: "Checking...",
    show: "Show",
    hide: "Hide",
    desc_director: "Full access",
    desc_manager: "Branch management",
    desc_cashier: "POS only",
    desc_storekeeper: "Inventory only",
  },
  ar: {
    title: "تسجيل الدخول",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    submit: "دخول",
    demo_hint: "وصول سريع — اختر الدور:",
    error: "البريد أو كلمة المرور غير صحيحة",
    loading: "جارٍ التحقق...",
    show: "إظهار",
    hide: "إخفاء",
    desc_director: "وصول كامل",
    desc_manager: "إدارة الفرع",
    desc_cashier: "نقطة البيع فقط",
    desc_storekeeper: "المخزون فقط",
  },
};

const ROLE_DESC_KEY: Record<UserRole, keyof (typeof CONTENT)["uz"]> = {
  director: "desc_director",
  manager: "desc_manager",
  cashier: "desc_cashier",
  storekeeper: "desc_storekeeper",
};

export default function LoginForm() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = (locale as Locale) || "en";
  const c = CONTENT[lang] || CONTENT.uz;
  const router = useRouter();
  const login = useAuthStore((s) => s.login);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const doLogin = async (loginEmail: string, loginPassword: string) => {
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const user = usersData.users.find(
      (u) => u.email === loginEmail && u.password === loginPassword
    );
    if (!user) {
      setError(c.error);
      setLoading(false);
      return;
    }
    login(
      {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role as UserRole,
        avatar: user.avatar,
        branch_id: user.branch_id,
        branch_name: user.branch_name,
        tenant_id: user.tenant_id,
        store_name: user.store_name,
        redirect: user.redirect,
      },
      lang
    );
    router.push(`/${lang}${user.redirect}`);
  };

  const handleDemoLogin = (role: UserRole) => {
    if (loading) return;
    setSelectedRole(role);
    const user = usersData.users.find((u) => u.role === role);
    if (user) {
      setEmail(user.email);
      setPassword("demo123");
      doLogin(user.email, "demo123");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await doLogin(email, password);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Logo mobile */}
      <div className="flex items-center gap-2.5 mb-8 lg:hidden">
        <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-[0_0_16px_rgba(245,158,11,0.4)]">
          <Zap className="w-4 h-4 text-black fill-black" />
        </div>
        <div>
          <div className="font-bold text-white leading-none">Yanchar</div>
          <div className="text-[9px] text-brand-400 tracking-widest uppercase">Mega Tahlil</div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-bold text-white mb-1">{c.title}</h1>
        <p className="text-surface-500 text-sm mb-8">{c.demo_hint}</p>

        {/* Demo role cards */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          {DEMO_ROLES.map((role) => {
            const color = ROLE_COLORS[role];
            const isSelected = selectedRole === role;
            const demoUser = usersData.users.find((u) => u.role === role);
            return (
              <motion.button
                key={role}
                onClick={() => handleDemoLogin(role)}
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.97 }}
                className={cn(
                  "relative flex flex-col gap-1.5 p-3 rounded-xl border text-start transition-all duration-200 overflow-hidden disabled:opacity-60",
                  isSelected
                    ? "border-brand-500/60 bg-brand-500/10"
                    : "border-white/8 bg-surface-800/50 hover:border-white/16 hover:bg-surface-800"
                )}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    {loading
                      ? <div className="w-3.5 h-3.5 rounded-full border-2 border-brand-400/40 border-t-brand-400 animate-spin" />
                      : <ShieldCheck className="w-3.5 h-3.5 text-brand-400" />
                    }
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-sm shrink-0"
                    style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                  >
                    {ROLE_ICONS[role]}
                  </div>
                  <div className="min-w-0">
                    <div className="text-white text-xs font-semibold truncate">
                      {ROLE_LABELS[role][lang] || ROLE_LABELS[role].uz}
                    </div>
                    <div className="text-surface-500 text-[11px] leading-tight">
                      {c[ROLE_DESC_KEY[role]]}
                    </div>
                  </div>
                </div>
                {demoUser && (
                  <div className="text-[10px] text-surface-600 font-mono truncate ps-0.5">
                    {demoUser.email}
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-px bg-white/8" />
          <span className="text-surface-600 text-xs">yoki</span>
          <div className="flex-1 h-px bg-white/8" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Email */}
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setSelectedRole(null); }}
              placeholder={c.email}
              required
              className="w-full bg-surface-800/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-surface-600 focus:outline-none focus:border-brand-500/60 focus:bg-surface-800 transition-all"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={c.password}
              required
              className="w-full bg-surface-800/60 border border-white/10 rounded-xl px-4 py-3 pe-12 text-sm text-white placeholder-surface-600 focus:outline-none focus:border-brand-500/60 focus:bg-surface-800 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute inset-y-0 end-3 flex items-center text-surface-500 hover:text-surface-300 transition-colors"
            >
              {showPass
                ? <EyeOff className="w-4 h-4" />
                : <Eye className="w-4 h-4" />
              }
            </button>
          </div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.01 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            className={cn(
              "w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200",
              loading
                ? "bg-brand-500/50 text-black/50 cursor-not-allowed"
                : "bg-brand-500 hover:bg-brand-400 text-black hover:shadow-[0_0_32px_rgba(245,158,11,0.4)]"
            )}
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                {c.loading}
              </>
            ) : (
              <>
                {c.submit}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </form>

        {/* Demo hint */}
        <p className="text-center text-surface-600 text-xs mt-5">
          Demo parol: <span className="text-brand-400 font-mono">demo123</span>
        </p>
      </motion.div>
    </div>
  );
}

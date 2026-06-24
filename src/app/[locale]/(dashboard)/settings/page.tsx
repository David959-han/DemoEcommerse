"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Lock, Palette, Bell, Check, Eye, EyeOff, Save } from "lucide-react";
import { useParams } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import LanguageSwitcher from "@/components/shared/LanguageSwitcher";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/authStore";
import { toast } from "@/lib/store/toastStore";
import { ROLE_LABELS, ROLE_COLORS } from "@/lib/types/auth";
import { D, type DashLang } from "@/i18n/dashboard";
import type { Locale } from "@/i18n/config";

type Tab = "profile" | "security" | "appearance" | "notifications";

export default function SettingsPage() {
  const { locale } = useParams<{ locale: Locale }>();
  const lang = ((locale as DashLang) || "en") as DashLang;
  const s = D.settings;
  const user = useAuthStore(st => st.user);
  const role = user?.role ?? "cashier";
  const accentColor = ROLE_COLORS[role];

  const TABS: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: "profile",       label: s.tabProfile[lang],    icon: User    },
    { key: "security",      label: s.tabSecurity[lang],   icon: Lock    },
    { key: "appearance",    label: s.tabAppearance[lang], icon: Palette },
    { key: "notifications", label: s.tabNotifs[lang],     icon: Bell    },
  ];

  const NOTIF_ITEMS = [
    { key: "low_stock",    label: s.notif1Label[lang], desc: s.notif1Desc[lang] },
    { key: "new_order",    label: s.notif2Label[lang], desc: s.notif2Desc[lang] },
    { key: "daily_report", label: s.notif3Label[lang], desc: s.notif3Desc[lang] },
    { key: "login_alert",  label: s.notif4Label[lang], desc: s.notif4Desc[lang] },
  ];

  const [tab, setTab] = useState<Tab>("profile");
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [oldPwd, setOldPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [notifs, setNotifs] = useState<Record<string, boolean>>({
    low_stock: true, new_order: true, daily_report: false, login_alert: true,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) { setName(user.name); setEmail(user.email); }
  }, [user]);

  const handleSaveProfile = async () => {
    if (!name.trim()) { toast.error(s.toastNameReq[lang]); return; }
    setSaving(true);
    await new Promise(r => setTimeout(r, 700));
    setSaving(false);
    toast.success(s.toastProfileSaved[lang]);
  };

  const handleSavePassword = async () => {
    if (!oldPwd) { toast.error(s.toastPwdReq[lang]); return; }
    if (newPwd.length < 6) { toast.error(s.toastPwdShort[lang]); return; }
    if (newPwd !== confirmPwd) { toast.error(s.toastPwdMismatch[lang]); return; }
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    setOldPwd(""); setNewPwd(""); setConfirmPwd("");
    toast.success(s.toastPwdChanged[lang]);
  };

  const handleSaveNotifs = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 500));
    setSaving(false);
    toast.success(s.toastNotifSaved[lang]);
  };

  const avatar = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase() || "??";

  return (
    <div className="max-w-3xl space-y-5">
      <PageHeader title={s.title[lang]} subtitle={s.subtitle[lang]} />

      <div className="flex gap-5">
        {/* Left tabs */}
        <div className="w-44 shrink-0 space-y-1">
          {TABS.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={cn(
                "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-start",
                tab === t.key
                  ? "bg-brand-500/10 text-brand-400 border border-brand-500/25"
                  : "text-surface-400 hover:text-white hover:bg-surface-800/60"
              )}>
              <t.icon className="w-4 h-4 shrink-0" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Right content */}
        <div className="flex-1 min-w-0">

          {tab === "profile" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="p-5 rounded-2xl border border-white/8 bg-surface-900/80 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold"
                    style={{ background: `${accentColor}20`, border: `2px solid ${accentColor}40`, color: accentColor }}>
                    {avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{user?.name}</div>
                    <div className="text-sm mt-0.5" style={{ color: accentColor }}>
                      {ROLE_LABELS[role]?.[lang === "en" ? "en" : "uz"] || ROLE_LABELS[role]?.uz}
                    </div>
                    <div className="text-surface-600 text-xs mt-1">{user?.email}</div>
                  </div>
                </div>

                <div className="h-px bg-white/6" />

                <div className="space-y-3">
                  <div>
                    <label className="block text-surface-400 text-xs font-medium mb-1.5">{s.fFullName[lang]}</label>
                    <input value={name} onChange={e => setName(e.target.value)}
                      className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-surface-400 text-xs font-medium mb-1.5">{s.fEmail[lang]}</label>
                    <input value={email} onChange={e => setEmail(e.target.value)} type="email"
                      className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-surface-400 text-xs font-medium mb-1.5">{s.fRole[lang]}</label>
                    <div className="w-full bg-surface-800/50 border border-white/6 rounded-xl px-3 py-2.5 text-sm text-surface-500 cursor-not-allowed">
                      {ROLE_LABELS[role]?.[lang === "en" ? "en" : "uz"] || ROLE_LABELS[role]?.uz}
                      <span className="ms-2 text-xs text-surface-600">({s.roleReadonly[lang]})</span>
                    </div>
                  </div>
                </div>

                <button onClick={handleSaveProfile} disabled={saving}
                  className="flex items-center gap-2 px-4 py-2.5 bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm rounded-xl transition-all disabled:opacity-60">
                  {saving ? <div className="w-4 h-4 rounded-full border-2 border-black/30 border-t-black animate-spin" /> : <Save className="w-4 h-4" />}
                  {D.common.save[lang]}
                </button>
              </div>
            </motion.div>
          )}

          {tab === "security" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="p-5 rounded-2xl border border-white/8 bg-surface-900/80 space-y-4">
                <h3 className="text-white font-semibold text-sm">{s.pwdTitle[lang]}</h3>
                {([
                  { label: s.pwdCurrent[lang], val: oldPwd,     set: setOldPwd,     show: showOld, toggle: () => setShowOld(p => !p) },
                  { label: s.pwdNew[lang],     val: newPwd,     set: setNewPwd,     show: showNew, toggle: () => setShowNew(p => !p) },
                  { label: s.pwdRepeat[lang],  val: confirmPwd, set: setConfirmPwd, show: showNew, toggle: () => setShowNew(p => !p) },
                ] as { label: string; val: string; set: (v: string) => void; show: boolean; toggle: () => void }[]).map((f, i) => (
                  <div key={i}>
                    <label className="block text-surface-400 text-xs font-medium mb-1.5">{f.label}</label>
                    <div className="relative">
                      <input type={f.show ? "text" : "password"} value={f.val} onChange={e => f.set(e.target.value)}
                        className="w-full bg-surface-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50 pe-10 transition-colors" />
                      <button type="button" onClick={f.toggle}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-500 hover:text-white transition-colors">
                        {f.show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                ))}

                {newPwd && confirmPwd && (
                  <div className={cn(
                    "flex items-center gap-2 text-xs px-3 py-2 rounded-lg",
                    newPwd === confirmPwd
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "bg-red-500/10 text-red-400 border border-red-500/20"
                  )}>
                    {newPwd === confirmPwd && <Check className="w-3 h-3" />}
                    {newPwd === confirmPwd ? s.pwdMatch[lang] : s.pwdMismatch[lang]}
                  </div>
                )}

                <button onClick={handleSavePassword} disabled={saving}
                  className="flex items-center gap-2 px-4 py-2.5 bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm rounded-xl transition-all disabled:opacity-60">
                  {saving ? <div className="w-4 h-4 rounded-full border-2 border-black/30 border-t-black animate-spin" /> : <Lock className="w-4 h-4" />}
                  {s.pwdUpdate[lang]}
                </button>
              </div>

              <div className="p-5 rounded-2xl border border-white/8 bg-surface-900/80 space-y-3">
                <h3 className="text-white font-semibold text-sm">{s.sessionTitle[lang]}</h3>
                {([
                  { label: s.sessionDevice[lang], value: "Linux / Firefox" },
                  { label: s.sessionIP[lang],     value: "192.168.1.1"    },
                  { label: s.sessionTime[lang],   value: s.sessionValue[lang] },
                ] as { label: string; value: string }[]).map((r, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                    <span className="text-surface-400 text-sm">{r.label}</span>
                    <span className="text-surface-300 text-sm font-mono">{r.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {tab === "appearance" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="p-5 rounded-2xl border border-white/8 bg-surface-900/80 space-y-4">
                <h3 className="text-white font-semibold text-sm">{s.langTitle[lang]}</h3>
                <div className="p-3 rounded-xl bg-surface-800/60">
                  <LanguageSwitcher mode="row" />
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-white/8 bg-surface-900/80 space-y-4">
                <h3 className="text-white font-semibold text-sm">{s.themeTitle[lang]}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {([
                    { label: s.themeDark[lang],  value: "dark",  active: true  },
                    { label: s.themeLight[lang], value: "light", active: false },
                  ] as { label: string; value: string; active: boolean }[]).map(th => (
                    <div key={th.value}
                      className={cn(
                        "relative p-4 rounded-xl border transition-all cursor-pointer",
                        th.active ? "border-brand-500/40 bg-brand-500/8" : "border-white/8 bg-surface-800/30 opacity-40 cursor-not-allowed"
                      )}>
                      <div className="flex gap-1.5 mb-3">
                        <div className="w-2 h-2 rounded-full bg-red-400/60" />
                        <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
                        <div className="w-2 h-2 rounded-full bg-green-400/60" />
                      </div>
                      <div className={cn("h-10 rounded-lg mb-2", th.value === "dark" ? "bg-zinc-900" : "bg-gray-100")} />
                      <div className={cn("h-2 rounded w-3/4 mb-1.5", th.value === "dark" ? "bg-zinc-700" : "bg-gray-300")} />
                      <div className={cn("h-2 rounded w-1/2", th.value === "dark" ? "bg-zinc-700" : "bg-gray-300")} />
                      <div className="mt-2 text-xs text-surface-400">{th.label}</div>
                      {th.active && <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-brand-500 flex items-center justify-center"><Check className="w-2.5 h-2.5 text-black" /></div>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-white/8 bg-surface-900/80 space-y-3">
                <h3 className="text-white font-semibold text-sm">{s.accentTitle[lang]}</h3>
                <div className="flex gap-2">
                  {["#f59e0b", "#3b82f6", "#22c55e", "#a855f7", "#ec4899", "#f97316"].map(color => (
                    <button key={color}
                      className={cn("w-8 h-8 rounded-full border-2 transition-all hover:scale-110",
                        color === "#f59e0b" ? "border-white scale-110" : "border-transparent")}
                      style={{ background: color }} />
                  ))}
                </div>
                <p className="text-surface-600 text-xs">{s.accentSoon[lang]}</p>
              </div>
            </motion.div>
          )}

          {tab === "notifications" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="p-5 rounded-2xl border border-white/8 bg-surface-900/80 space-y-1">
                <h3 className="text-white font-semibold text-sm mb-4">{s.notifTitle[lang]}</h3>
                {NOTIF_ITEMS.map((item) => (
                  <div key={item.key} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                    <div>
                      <div className="text-white text-sm">{item.label}</div>
                      <div className="text-surface-500 text-xs mt-0.5">{item.desc}</div>
                    </div>
                    <button onClick={() => setNotifs(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                      className={cn("relative w-10 h-5 rounded-full transition-all shrink-0",
                        notifs[item.key] ? "bg-brand-500" : "bg-surface-700")}>
                      <div className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all",
                        notifs[item.key] ? "left-5" : "left-0.5")} />
                    </button>
                  </div>
                ))}
                <div className="pt-3">
                  <button onClick={handleSaveNotifs} disabled={saving}
                    className="flex items-center gap-2 px-4 py-2.5 bg-brand-500 hover:bg-brand-400 text-black font-semibold text-sm rounded-xl transition-all disabled:opacity-60">
                    {saving ? <div className="w-4 h-4 rounded-full border-2 border-black/30 border-t-black animate-spin" /> : <Save className="w-4 h-4" />}
                    {D.common.save[lang]}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}

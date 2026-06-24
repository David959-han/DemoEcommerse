"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Plus, Search, Pencil, Trash2, X, MapPin, Phone, Users, TrendingUp, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { toast } from "@/lib/store/toastStore";
import { D, type DashLang } from "@/i18n/dashboard";
import branchesData from "@/data/branches.json";

type BranchStatus = "active" | "construction" | "closed";

interface Branch {
  id: string; name: string; address: string; phone: string; manager: string;
  employees_count: number; monthly_revenue: number;
  status: BranchStatus; opened: string | null; area_m2: number;
}

const EMPTY: Omit<Branch, "id"> = {
  name: "", address: "", phone: "", manager: "",
  employees_count: 0, monthly_revenue: 0,
  status: "active", opened: new Date().toISOString().slice(0, 10), area_m2: 100,
};

function fmt(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + " mln so'm";
  return n.toLocaleString("uz-UZ") + " so'm";
}

export default function BranchesPage() {
  const { locale } = useParams<{ locale: string }>();
  const lang = ((locale as DashLang) || "en") as DashLang;

  const STATUS_CFG = (s: BranchStatus) => {
    if (s === "active")       return { label: D.common.active[lang],        color: "text-emerald-400", bg: "bg-emerald-500/15" };
    if (s === "construction") return { label: D.branches.construction[lang], color: "text-amber-400",  bg: "bg-amber-500/15"   };
    return                           { label: D.branches.closed[lang],       color: "text-surface-500", bg: "bg-surface-700/40" };
  };

  const [loading, setLoading] = useState(true);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [modal, setModal] = useState<"add" | "edit" | "delete" | null>(null);
  const [form, setForm] = useState<Omit<Branch, "id">>(EMPTY);
  const [editing, setEditing] = useState<Branch | null>(null);
  const [deleting, setDeleting] = useState<Branch | null>(null);

  useEffect(() => {
    setTimeout(() => { setBranches(branchesData.branches as Branch[]); setLoading(false); }, 500);
  }, []);

  const filtered = useMemo(() => branches.filter((b) => {
    const q = search.toLowerCase();
    return (!q || b.name.toLowerCase().includes(q) || b.address.toLowerCase().includes(q) || b.manager.toLowerCase().includes(q))
      && (filterStatus === "all" || b.status === filterStatus);
  }), [branches, search, filterStatus]);

  function openAdd() { setForm({ ...EMPTY }); setEditing(null); setModal("add"); }
  function openEdit(b: Branch) {
    setForm({ name: b.name, address: b.address, phone: b.phone, manager: b.manager, employees_count: b.employees_count, monthly_revenue: b.monthly_revenue, status: b.status, opened: b.opened, area_m2: b.area_m2 });
    setEditing(b); setModal("edit");
  }
  function openDelete(b: Branch) { setDeleting(b); setModal("delete"); }

  function handleSave() {
    if (!form.name.trim()) { toast.error(lang === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : lang === "en" ? "Please fill all required fields" : "Iltimos, barcha majburiy maydonlarni to'ldiring"); return; }
    if (editing) {
      setBranches((prev) => prev.map((b) => b.id === editing.id ? { ...editing, ...form } : b));
      toast.success(lang === "en" ? "Branch updated" : lang === "ar" ? "تم التحديث" : "Filial yangilandi");
    } else {
      setBranches((prev) => [{ ...form, id: `B${Date.now()}` }, ...prev]);
      toast.success(lang === "en" ? "Branch added" : lang === "ar" ? "تمت الإضافة" : "Filial qo'shildi");
    }
    setModal(null);
  }

  function handleDelete() {
    if (!deleting) return;
    setBranches((prev) => prev.filter((b) => b.id !== deleting.id));
    toast.success(lang === "en" ? "Branch deleted" : lang === "ar" ? "تم الحذف" : "Filial o'chirildi");
    setModal(null);
  }

  const totalRevenue = branches.filter((b) => b.status === "active").reduce((s, b) => s + b.monthly_revenue, 0);
  const br = D.branches;
  const c = D.common;

  return (
    <div className="p-4 md:p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center">
            <Building2 className="w-4.5 h-4.5 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-none">{br.title[lang]}</h1>
            <p className="text-surface-500 text-xs mt-0.5">{branches.filter((b) => b.status === "active").length} {c.active[lang].toLowerCase()} {br.subtitle[lang]}</p>
          </div>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={openAdd}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-brand-500 hover:bg-brand-400 text-black rounded-lg text-sm font-semibold transition-colors">
          <Plus className="w-4 h-4" /> {c.add[lang]}
        </motion.button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: br.totalBranch[lang],   value: branches.length,                                             color: "text-white"       },
          { label: c.active[lang],         value: branches.filter((b) => b.status === "active").length,        color: "text-emerald-400" },
          { label: br.construction[lang],  value: branches.filter((b) => b.status === "construction").length,  color: "text-amber-400"   },
          { label: br.monthlyRev[lang],    value: fmt(totalRevenue),                                           color: "text-brand-400"   },
        ].map((s) => (
          <div key={s.label} className="bg-surface-900 border border-white/6 rounded-xl p-4">
            <div className="text-surface-500 text-xs mb-1">{s.label}</div>
            <div className={cn("text-lg font-bold truncate", s.color)}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-40 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-500" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={c.search[lang]}
            className="w-full bg-surface-900 border border-white/8 rounded-lg py-2 pl-9 pr-3 text-sm text-white placeholder-surface-600 focus:outline-none focus:border-brand-500/50" />
        </div>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-surface-900 border border-white/8 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500/50">
          <option value="all">{br.allStatus[lang]}</option>
          <option value="active">{c.active[lang]}</option>
          <option value="construction">{br.construction[lang]}</option>
          <option value="closed">{br.closed[lang]}</option>
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.length === 0 && (
            <div className="col-span-full py-12 text-center text-surface-500">{br.notFound[lang]}</div>
          )}
          {filtered.map((branch, i) => {
            const st = STATUS_CFG(branch.status);
            return (
              <motion.div key={branch.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                className="bg-surface-900 border border-white/6 rounded-2xl p-5 hover:border-white/12 transition-colors group">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-white font-semibold text-sm">{branch.name}</h3>
                    <span className={cn("inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full mt-1.5", st.bg, st.color)}>
                      {branch.status === "active" ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {st.label}
                    </span>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEdit(branch)} className="p-1.5 rounded-lg hover:bg-white/8 text-surface-400 hover:text-white transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                    <button onClick={() => openDelete(branch)} className="p-1.5 rounded-lg hover:bg-red-500/15 text-surface-400 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-surface-400"><MapPin className="w-3.5 h-3.5 shrink-0 text-surface-500" /><span className="truncate">{branch.address}</span></div>
                  <div className="flex items-center gap-2 text-surface-400"><Phone className="w-3.5 h-3.5 shrink-0 text-surface-500" /><span>{branch.phone}</span></div>
                  <div className="flex items-center gap-2 text-surface-400">
                    <Users className="w-3.5 h-3.5 shrink-0 text-surface-500" />
                    <span>{branch.employees_count} {lang === "ar" ? "موظف" : lang === "en" ? "employees" : "xodim"} · {branch.area_m2} m²</span>
                  </div>
                </div>
                {branch.status === "active" && (
                  <div className="mt-4 pt-3 border-t border-white/6 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-surface-500 text-xs"><TrendingUp className="w-3.5 h-3.5" />{br.monthlyRev[lang]}</div>
                    <div className="text-brand-400 font-semibold text-sm">{fmt(branch.monthly_revenue)}</div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      <AnimatePresence>
        {(modal === "add" || modal === "edit") && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModal(null)} />
            <motion.div className="relative w-full max-w-md bg-surface-900 border border-white/10 rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.95, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 16 }}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-white font-semibold">{modal === "add" ? br.addTitle[lang] : br.editTitle[lang]}</h2>
                <button onClick={() => setModal(null)} className="p-1.5 rounded-lg hover:bg-white/8 text-surface-400 hover:text-white"><X className="w-4 h-4" /></button>
              </div>
              <div className="space-y-3">
                {([[br.colName[lang], "name", "text"], [br.fAddress[lang], "address", "text"], [c.phone[lang], "phone", "tel"], [br.fManager[lang], "manager", "text"]] as [string, keyof typeof form, string][]).map(([label, key, type]) => (
                  <div key={key}>
                    <label className="text-surface-400 text-xs mb-1 block">{label}</label>
                    <input type={type} value={form[key] as string} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
                      className="w-full bg-surface-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/50" />
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-surface-400 text-xs mb-1 block">{c.status[lang]}</label>
                    <select value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value as BranchStatus }))}
                      className="w-full bg-surface-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/50">
                      <option value="active">{c.active[lang]}</option>
                      <option value="construction">{br.construction[lang]}</option>
                      <option value="closed">{br.closed[lang]}</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-surface-400 text-xs mb-1 block">{br.fArea[lang]}</label>
                    <input type="number" value={form.area_m2} onChange={(e) => setForm((p) => ({ ...p, area_m2: Number(e.target.value) }))}
                      className="w-full bg-surface-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/50" />
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-5">
                <button onClick={() => setModal(null)} className="flex-1 py-2.5 rounded-lg border border-white/10 text-surface-300 text-sm hover:bg-white/5 transition-colors">{c.cancel[lang]}</button>
                <button onClick={handleSave} className="flex-1 py-2.5 rounded-lg bg-brand-500 hover:bg-brand-400 text-black text-sm font-semibold transition-colors">{c.save[lang]}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modal === "delete" && deleting && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModal(null)} />
            <motion.div className="relative w-full max-w-sm bg-surface-900 border border-white/10 rounded-2xl p-6" initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}>
              <h2 className="text-white font-semibold text-center mb-1">{br.delTitle[lang]}</h2>
              <p className="text-surface-400 text-sm text-center mb-5"><span className="text-white">{deleting.name}</span> {br.delText[lang]}</p>
              <div className="flex gap-2">
                <button onClick={() => setModal(null)} className="flex-1 py-2.5 rounded-lg border border-white/10 text-surface-300 text-sm hover:bg-white/5 transition-colors">{c.cancel[lang]}</button>
                <button onClick={handleDelete} className="flex-1 py-2.5 rounded-lg bg-red-500 hover:bg-red-400 text-white text-sm font-semibold transition-colors">{c.delete[lang]}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

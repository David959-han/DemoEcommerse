"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Truck, Plus, Search, Pencil, Trash2, X, Phone, Package, Star, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { toast } from "@/lib/store/toastStore";
import { D, type DashLang } from "@/i18n/dashboard";
import suppliersData from "@/data/suppliers.json";

type SupplierStatus = "active" | "inactive";

interface Supplier {
  id: string; name: string; contact: string; phone: string; email: string;
  address: string; categories: string[]; products_count: number;
  last_delivery: string; total_purchases: number; status: SupplierStatus; rating: number;
}

const EMPTY: Omit<Supplier, "id"> = {
  name: "", contact: "", phone: "", email: "", address: "",
  categories: [], products_count: 0,
  last_delivery: new Date().toISOString().slice(0, 10),
  total_purchases: 0, status: "active", rating: 5.0,
};

function fmt(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + " mln so'm";
  return n.toLocaleString("uz-UZ") + " so'm";
}

export default function SuppliersPage() {
  const { locale } = useParams<{ locale: string }>();
  const lang = ((locale as DashLang) || "en") as DashLang;

  const [loading, setLoading] = useState(true);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [modal, setModal] = useState<"add" | "edit" | "delete" | null>(null);
  const [form, setForm] = useState<Omit<Supplier, "id">>(EMPTY);
  const [catInput, setCatInput] = useState("");
  const [editing, setEditing] = useState<Supplier | null>(null);
  const [deleting, setDeleting] = useState<Supplier | null>(null);

  useEffect(() => {
    setTimeout(() => { setSuppliers(suppliersData.suppliers as Supplier[]); setLoading(false); }, 500);
  }, []);

  const filtered = useMemo(() => suppliers.filter((s) => {
    const q = search.toLowerCase();
    return (!q || s.name.toLowerCase().includes(q) || s.contact.toLowerCase().includes(q) || s.email.toLowerCase().includes(q))
      && (filterStatus === "all" || s.status === filterStatus);
  }), [suppliers, search, filterStatus]);

  function openAdd() { setForm({ ...EMPTY, categories: [] }); setCatInput(""); setEditing(null); setModal("add"); }
  function openEdit(s: Supplier) { setForm({ ...s }); setCatInput(s.categories.join(", ")); setEditing(s); setModal("edit"); }
  function openDelete(s: Supplier) { setDeleting(s); setModal("delete"); }

  function handleSave() {
    if (!form.name.trim()) { toast.error(lang === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : lang === "en" ? "Please fill all required fields" : "Iltimos, barcha majburiy maydonlarni to'ldiring"); return; }
    const cats = catInput.split(",").map((c) => c.trim()).filter(Boolean);
    const data = { ...form, categories: cats };
    if (editing) {
      setSuppliers((prev) => prev.map((s) => s.id === editing.id ? { ...editing, ...data } : s));
      toast.success(lang === "en" ? "Supplier updated" : lang === "ar" ? "تم التحديث" : "Yetkazuvchi yangilandi");
    } else {
      setSuppliers((prev) => [{ ...data, id: `S${Date.now()}` }, ...prev]);
      toast.success(lang === "en" ? "Supplier added" : lang === "ar" ? "تمت الإضافة" : "Yetkazuvchi qo'shildi");
    }
    setModal(null);
  }

  function handleDelete() {
    if (!deleting) return;
    setSuppliers((prev) => prev.filter((s) => s.id !== deleting.id));
    toast.success(lang === "en" ? "Supplier deleted" : lang === "ar" ? "تم الحذف" : "Yetkazuvchi o'chirildi");
    setModal(null);
  }

  const totalPurchases = suppliers.reduce((s, sup) => s + sup.total_purchases, 0);
  const sup = D.suppliers;
  const c = D.common;

  return (
    <div className="p-4 md:p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-orange-500/15 border border-orange-500/25 flex items-center justify-center">
            <Truck className="w-4.5 h-4.5 text-orange-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-none">{sup.title[lang]}</h1>
            <p className="text-surface-500 text-xs mt-0.5">{suppliers.filter((s) => s.status === "active").length} {c.active[lang].toLowerCase()} {sup.subtitle[lang]}</p>
          </div>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={openAdd}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-brand-500 hover:bg-brand-400 text-black rounded-lg text-sm font-semibold transition-colors">
          <Plus className="w-4 h-4" /> {c.add[lang]}
        </motion.button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: sup.totalSup[lang],    value: suppliers.length,                                  color: "text-white"       },
          { label: c.active[lang],        value: suppliers.filter((s) => s.status === "active").length, color: "text-emerald-400" },
          { label: sup.totalProducts[lang], value: suppliers.reduce((a, s) => a + s.products_count, 0), color: "text-cyan-400" },
          { label: sup.totalDebt[lang],   value: fmt(totalPurchases),                               color: "text-brand-400"   },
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
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={sup.searchPh[lang]}
            className="w-full bg-surface-900 border border-white/8 rounded-lg py-2 pl-9 pr-3 text-sm text-white placeholder-surface-600 focus:outline-none focus:border-brand-500/50" />
        </div>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-surface-900 border border-white/8 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500/50">
          <option value="all">{c.allStatus[lang]}</option>
          <option value="active">{c.active[lang]}</option>
          <option value="inactive">{c.inactive[lang]}</option>
        </select>
      </div>

      {loading ? <TableSkeleton rows={5} /> : (
        <div className="bg-surface-900 border border-white/6 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/6">
                {[sup.colSupplier[lang], sup.colCategories[lang], sup.colProducts[lang], sup.colLastDelivery[lang], sup.colPurchases[lang], sup.colRating[lang], c.status[lang], ""].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-surface-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="py-12 text-center text-surface-500">{sup.notFound[lang]}</td></tr>
              )}
              {filtered.map((s, i) => (
                <motion.tr key={s.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="border-b border-white/4 hover:bg-white/3 transition-colors">
                  <td className="px-4 py-3">
                    <div className="text-white font-medium">{s.name}</div>
                    <div className="flex items-center gap-1 text-surface-500 text-xs mt-0.5"><Phone className="w-3 h-3" />{s.phone}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {s.categories.map((cat) => (
                        <span key={cat} className="px-1.5 py-0.5 rounded-md bg-surface-800 text-surface-300 text-[10px]">{cat}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-surface-300"><Package className="w-3.5 h-3.5 text-surface-500" /><span className="text-xs">{s.products_count}</span></div>
                  </td>
                  <td className="px-4 py-3 text-surface-400 text-xs">{s.last_delivery}</td>
                  <td className="px-4 py-3 text-surface-200 text-xs font-mono">{fmt(s.total_purchases)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-brand-400 fill-brand-400" /><span className="text-brand-300 text-xs font-medium">{s.rating.toFixed(1)}</span></div>
                  </td>
                  <td className="px-4 py-3">
                    {s.status === "active"
                      ? <span className="flex items-center gap-1 text-emerald-400 text-xs"><CheckCircle2 className="w-3.5 h-3.5" />{c.active[lang]}</span>
                      : <span className="flex items-center gap-1 text-surface-500 text-xs"><XCircle className="w-3.5 h-3.5" />{c.inactive[lang]}</span>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 justify-end">
                      <button onClick={() => openEdit(s)} className="p-1.5 rounded-lg hover:bg-white/8 text-surface-400 hover:text-white transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                      <button onClick={() => openDelete(s)} className="p-1.5 rounded-lg hover:bg-red-500/15 text-surface-400 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AnimatePresence>
        {(modal === "add" || modal === "edit") && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModal(null)} />
            <motion.div className="relative w-full max-w-md bg-surface-900 border border-white/10 rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.95, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 16 }}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-white font-semibold">{modal === "add" ? sup.addTitle[lang] : sup.editTitle[lang]}</h2>
                <button onClick={() => setModal(null)} className="p-1.5 rounded-lg hover:bg-white/8 text-surface-400 hover:text-white"><X className="w-4 h-4" /></button>
              </div>
              <div className="space-y-3">
                {([
                  [sup.fName[lang],    "name",    "text"],
                  [sup.fContact[lang], "contact", "text"],
                  [sup.fPhone[lang],   "phone",   "tel" ],
                  ["Email",            "email",   "email"],
                  [sup.fAddress[lang], "address", "text"],
                ] as [string, keyof typeof form, string][]).map(([label, key, type]) => (
                  <div key={key}>
                    <label className="text-surface-400 text-xs mb-1 block">{label}</label>
                    <input type={type} value={form[key] as string} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
                      className="w-full bg-surface-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/50" />
                  </div>
                ))}
                <div>
                  <label className="text-surface-400 text-xs mb-1 block">{sup.fCategory[lang]}</label>
                  <input type="text" value={catInput} onChange={(e) => setCatInput(e.target.value)}
                    placeholder={sup.fCatPh[lang]}
                    className="w-full bg-surface-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/50" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-surface-400 text-xs mb-1 block">{c.status[lang]}</label>
                    <select value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value as SupplierStatus }))}
                      className="w-full bg-surface-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/50">
                      <option value="active">{c.active[lang]}</option>
                      <option value="inactive">{c.inactive[lang]}</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-surface-400 text-xs mb-1 block">{sup.colRating[lang]} (1–5)</label>
                    <input type="number" min="1" max="5" step="0.1" value={form.rating} onChange={(e) => setForm((p) => ({ ...p, rating: Number(e.target.value) }))}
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
              <h2 className="text-white font-semibold text-center mb-1">{sup.delTitle[lang]}</h2>
              <p className="text-surface-400 text-sm text-center mb-5"><span className="text-white">{deleting.name}</span> {sup.delText[lang]}</p>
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

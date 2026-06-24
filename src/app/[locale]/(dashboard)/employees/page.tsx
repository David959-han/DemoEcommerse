"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Plus, Search, X, Pencil, Trash2, CheckCircle2, XCircle } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { toast } from "@/lib/store/toastStore";
import { ROLE_LABELS, ROLE_COLORS, type UserRole } from "@/lib/types/auth";
import { D, type DashLang } from "@/i18n/dashboard";
import employeesData from "@/data/employees.json";

type Status = "active" | "inactive";
type Role = UserRole;

interface Employee {
  id: string; name: string; phone: string; email: string;
  role: Role; branch: string; branch_id: string;
  salary: number; hire_date: string; status: Status; avatar: string;
}

const BRANCHES = [
  { id: "B001", name: "Chilonzor filiali" },
  { id: "B002", name: "Yunusobod filiali" },
  { id: "B003", name: "Mirzo Ulugbek filiali" },
];
const ROLES: Role[] = ["director", "manager", "cashier", "storekeeper"];

const EMPTY: Omit<Employee, "id" | "avatar"> = {
  name: "", phone: "", email: "", role: "cashier",
  branch: "Chilonzor filiali", branch_id: "B001",
  salary: 3000000, hire_date: new Date().toISOString().slice(0, 10), status: "active",
};

function fmt(n: number) { return n.toLocaleString("uz-UZ") + " so'm"; }
function avatarUrl(name: string, color: string) {
  const bg = color.replace("#", "");
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=64&background=${bg}&color=fff&bold=true&length=2`;
}

export default function EmployeesPage() {
  const { locale } = useParams<{ locale: string }>();
  const lang = ((locale as DashLang) || "en") as DashLang;

  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [modal, setModal] = useState<"add" | "edit" | "delete" | null>(null);
  const [form, setForm] = useState<Omit<Employee, "id" | "avatar">>(EMPTY);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [deleting, setDeleting] = useState<Employee | null>(null);

  useEffect(() => {
    setTimeout(() => { setEmployees(employeesData.employees as Employee[]); setLoading(false); }, 500);
  }, []);

  const filtered = useMemo(() => employees.filter((e) => {
    const q = search.toLowerCase();
    return (!q || e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q) || e.phone.includes(q))
      && (filterRole === "all" || e.role === filterRole)
      && (filterStatus === "all" || e.status === filterStatus);
  }), [employees, search, filterRole, filterStatus]);

  function openAdd() { setForm({ ...EMPTY }); setEditing(null); setModal("add"); }
  function openEdit(e: Employee) {
    setForm({ name: e.name, phone: e.phone, email: e.email, role: e.role, branch: e.branch, branch_id: e.branch_id, salary: e.salary, hire_date: e.hire_date, status: e.status as Status });
    setEditing(e); setModal("edit");
  }
  function openDelete(e: Employee) { setDeleting(e); setModal("delete"); }

  function handleSave() {
    if (!form.name.trim()) { toast.error(lang === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : lang === "en" ? "Please fill all required fields" : "Iltimos, barcha majburiy maydonlarni to'ldiring"); return; }
    if (editing) {
      setEmployees((prev) => prev.map((e) => e.id === editing.id ? { ...editing, ...form } : e));
      toast.success(lang === "en" ? "Employee updated" : lang === "ar" ? "تم التحديث" : "Xodim yangilandi");
    } else {
      const initials = form.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      setEmployees((prev) => [{ ...form, id: `E${Date.now()}`, avatar: initials }, ...prev]);
      toast.success(lang === "en" ? "Employee added" : lang === "ar" ? "تمت الإضافة" : "Xodim qo'shildi");
    }
    setModal(null);
  }

  function handleDelete() {
    if (!deleting) return;
    setEmployees((prev) => prev.filter((e) => e.id !== deleting.id));
    toast.success(lang === "en" ? "Employee deleted" : lang === "ar" ? "تم الحذف" : "Xodim o'chirildi");
    setModal(null);
  }

  const stats = {
    total:       employees.length,
    active:      employees.filter((e) => e.status === "active").length,
    cashiers:    employees.filter((e) => e.role === "cashier").length,
    totalSalary: employees.filter((e) => e.status === "active").reduce((s, e) => s + e.salary, 0),
  };

  const emp = D.employees;
  const c = D.common;
  const rl = (r: Role) => ROLE_LABELS[r][lang === "en" ? "en" : "uz"];

  return (
    <div className="p-4 md:p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center">
            <Users className="w-4.5 h-4.5 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-none">{emp.title[lang]}</h1>
            <p className="text-surface-500 text-xs mt-0.5">{stats.active} {emp.subtitle[lang]} {stats.total}</p>
          </div>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={openAdd}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-brand-500 hover:bg-brand-400 text-black rounded-lg text-sm font-semibold transition-colors">
          <Plus className="w-4 h-4" /> {emp.addBtn[lang]}
        </motion.button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: emp.totalEmp[lang],    value: stats.total,            color: "text-white"       },
          { label: c.active[lang],        value: stats.active,           color: "text-emerald-400" },
          { label: emp.cashiers[lang],    value: stats.cashiers,         color: "text-cyan-400"    },
          { label: emp.totalSalary[lang], value: fmt(stats.totalSalary), color: "text-brand-400"   },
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
        <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)}
          className="bg-surface-900 border border-white/8 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500/50">
          <option value="all">{c.allRoles[lang]}</option>
          {ROLES.map((r) => <option key={r} value={r}>{rl(r)}</option>)}
        </select>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-surface-900 border border-white/8 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500/50">
          <option value="all">{c.allStatus[lang]}</option>
          <option value="active">{c.active[lang]}</option>
          <option value="inactive">{c.inactive[lang]}</option>
        </select>
      </div>

      {loading ? <TableSkeleton rows={6} /> : (
        <div className="bg-surface-900 border border-white/6 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/6">
                {[emp.colEmployee[lang], emp.colRole[lang], c.branch[lang], emp.colSalary[lang], emp.colHireDate[lang], c.status[lang], ""].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-surface-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="py-12 text-center text-surface-500">{emp.notFound[lang]}</td></tr>
              )}
              {filtered.map((e, i) => (
                <motion.tr key={e.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                  className="border-b border-white/4 hover:bg-white/3 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-white/10">
                        <Image src={avatarUrl(e.name, ROLE_COLORS[e.role])} alt={e.name} width={32} height={32} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="text-white font-medium">{e.name}</div>
                        <div className="text-surface-500 text-xs">{e.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{ background: `${ROLE_COLORS[e.role]}15`, color: ROLE_COLORS[e.role] }}>
                      {rl(e.role)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-surface-300 text-xs">{e.branch}</td>
                  <td className="px-4 py-3 text-surface-200 font-mono text-xs">{fmt(e.salary)}</td>
                  <td className="px-4 py-3 text-surface-500 text-xs">{e.hire_date}</td>
                  <td className="px-4 py-3">
                    {e.status === "active"
                      ? <span className="flex items-center gap-1 text-emerald-400 text-xs"><CheckCircle2 className="w-3.5 h-3.5" />{c.active[lang]}</span>
                      : <span className="flex items-center gap-1 text-surface-500 text-xs"><XCircle className="w-3.5 h-3.5" />{c.inactive[lang]}</span>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 justify-end">
                      <button onClick={() => openEdit(e)} className="p-1.5 rounded-lg hover:bg-white/8 text-surface-400 hover:text-white transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                      <button onClick={() => openDelete(e)} className="p-1.5 rounded-lg hover:bg-red-500/15 text-surface-400 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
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
                <h2 className="text-white font-semibold">{modal === "add" ? emp.addTitle[lang] : emp.editTitle[lang]}</h2>
                <button onClick={() => setModal(null)} className="p-1.5 rounded-lg hover:bg-white/8 text-surface-400 hover:text-white"><X className="w-4 h-4" /></button>
              </div>
              <div className="space-y-3">
                {([[emp.fFullName[lang], "name", "text"], [c.phone[lang], "phone", "tel"], ["Email", "email", "email"]] as [string, keyof typeof form, string][]).map(([label, key, type]) => (
                  <div key={key}>
                    <label className="text-surface-400 text-xs mb-1 block">{label}</label>
                    <input type={type} value={form[key] as string} onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
                      className="w-full bg-surface-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/50" />
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-surface-400 text-xs mb-1 block">{emp.fRole[lang]}</label>
                    <select value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value as Role }))}
                      className="w-full bg-surface-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/50">
                      {ROLES.map((r) => <option key={r} value={r}>{rl(r)}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-surface-400 text-xs mb-1 block">{emp.fStatus[lang]}</label>
                    <select value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value as Status }))}
                      className="w-full bg-surface-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/50">
                      <option value="active">{c.active[lang]}</option>
                      <option value="inactive">{c.inactive[lang]}</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-surface-400 text-xs mb-1 block">{emp.fBranch[lang]}</label>
                  <select value={form.branch_id} onChange={(e) => {
                    const b = BRANCHES.find((br) => br.id === e.target.value);
                    setForm((p) => ({ ...p, branch_id: e.target.value, branch: b?.name ?? "" }));
                  }} className="w-full bg-surface-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/50">
                    {BRANCHES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-surface-400 text-xs mb-1 block">{emp.fSalary[lang]}</label>
                    <input type="number" value={form.salary} onChange={(e) => setForm((p) => ({ ...p, salary: Number(e.target.value) }))}
                      className="w-full bg-surface-800 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500/50" />
                  </div>
                  <div>
                    <label className="text-surface-400 text-xs mb-1 block">{emp.fHireDate[lang]}</label>
                    <input type="date" value={form.hire_date} onChange={(e) => setForm((p) => ({ ...p, hire_date: e.target.value }))}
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
              <div className="w-12 h-12 rounded-full bg-red-500/15 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-5 h-5 text-red-400" />
              </div>
              <h2 className="text-white font-semibold text-center mb-1">{emp.delTitle[lang]}</h2>
              <p className="text-surface-400 text-sm text-center mb-5"><span className="text-white">{deleting.name}</span> {emp.delText[lang]}</p>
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

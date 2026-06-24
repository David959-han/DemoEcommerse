export type UserRole = "director" | "manager" | "cashier" | "storekeeper";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  branch_id: string | null;
  branch_name?: string;
  tenant_id: string;
  store_name: string;
  redirect: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  locale: string;
  login: (user: User, locale: string) => void;
  logout: () => void;
}

export const ROLE_LABELS: Record<UserRole, Record<string, string>> = {
  director: { uz: "Direktor", en: "Director", ar: "المدير" },
  manager: { uz: "Menejer", en: "Manager", ar: "المشرف" },
  cashier: { uz: "Kassir", en: "Cashier", ar: "أمين الصندوق" },
  storekeeper: { uz: "Omborchi", en: "Storekeeper", ar: "أمين المخزن" },
};

export const ROLE_COLORS: Record<UserRole, string> = {
  director: "#f59e0b",
  manager: "#06b6d4",
  cashier: "#22c55e",
  storekeeper: "#a855f7",
};

export const ROLE_ICONS: Record<UserRole, string> = {
  director: "🏢",
  manager: "📊",
  cashier: "💻",
  storekeeper: "📦",
};

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  director: ["dashboard", "pos", "products", "inventory", "customers", "employees", "branches", "suppliers", "purchases", "returns", "reports", "settings"],
  manager: ["dashboard", "products", "inventory", "customers", "suppliers", "purchases", "returns", "reports"],
  cashier: ["pos", "returns"],
  storekeeper: ["inventory", "purchases"],
};

export function hasPermission(role: UserRole, page: string): boolean {
  return ROLE_PERMISSIONS[role]?.includes(page) ?? false;
}

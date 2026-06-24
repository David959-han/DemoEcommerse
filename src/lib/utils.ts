import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, locale = "en"): string {
  if (locale === "ar") {
    return `${amount.toLocaleString("ar-SA")} سوم`;
  }
  if (locale === "en") {
    return `${amount.toLocaleString("en-US")} UZS`;
  }
  return `${amount.toLocaleString("uz-UZ")} so'm`;
}

const CATEGORY_IMAGES: Record<string, string> = {
  "Kiyim":        "photo-1523381210434-271e8be1f52b",
  "Poyabzal":     "photo-1542291026-7eec264c27ff",
  "Elektronika":  "photo-1498049794561-7780e7231661",
  "Kosmetika":    "photo-1596462502278-27bfdc403348",
  "Oziq-ovqat":   "photo-1542838132-92c53300491e",
  "Aksessuarlar": "photo-1523275335684-37898b6baf30",
  "Sport":        "photo-1552674605-db6ffd4facb5",
  "Atirlar":      "photo-1541643600914-78b084683702",
  "Parfyumeriya": "photo-1541643600914-78b084683702",
};

export function getCategoryImage(category: string, size = 80): string {
  const photoId = CATEGORY_IMAGES[category] ?? "photo-1523381210434-271e8be1f52b";
  return `https://images.unsplash.com/${photoId}?w=${size}&h=${size}&fit=crop&q=60`;
}

export function getProductImage(product: { photo?: string; category: string }, size = 80): string {
  if (product.photo) {
    return `https://images.unsplash.com/${product.photo}?w=${size}&h=${size}&fit=crop&q=60`;
  }
  return getCategoryImage(product.category, size);
}

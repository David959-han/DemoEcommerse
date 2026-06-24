"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, AuthState } from "@/lib/types/auth";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      locale: "en",

      login: (user: User, locale: string) => {
        set({ user, isAuthenticated: true, locale });
        // Rol + ID + expiry cookie ga yoziladi (middleware role-check uchun)
        const exp = Date.now() + 7 * 24 * 60 * 60 * 1000;
        const payload = btoa(JSON.stringify({ id: user.id, role: user.role, exp }));
        document.cookie = `yanchar-auth=${payload}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Strict`;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
        document.cookie = "yanchar-auth=; path=/; max-age=0; SameSite=Strict";
      },
    }),
    {
      name: "yanchar-auth",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        locale: state.locale,
      }),
    }
  )
);

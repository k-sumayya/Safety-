import { create } from "zustand";

interface AuthState {
  user: {
    name?: string;
    email?: string;
    phone?: string;
  } | null;
  isAuthenticated: boolean;
  setSignupData: (data: { name: string; email: string; phone: string }) => void;
  login: (user: any) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  setSignupData: (data) => set({ user: data }),
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));

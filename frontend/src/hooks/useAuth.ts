import { create } from "zustand";

interface Authentication {
  token: string | null;
  setToken: (token: string) => void;

  logout: () => void;

  hydrate: () => void;
}

export const useAuth = create<Authentication>((set) => ({
  token: null,

  setToken: (token) => {
    localStorage.setItem("token", token);
    set({ token });
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ token: null });
  },

  hydrate: () => {
    const token = localStorage.getItem("token");
    set({ token });
  },
}));

useAuth.getState().hydrate();

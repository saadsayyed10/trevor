import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware/persist";

interface User {
  id: string | null;
  email: string | null;
  createdAt: string | null;

  setId: (id: string) => void;
  setEmail: (email: string) => void;
  setCreatedAt: (createdAt: string) => void;

  reset: () => void;
}

export const useUser = create<User>()(
  persist(
    (set) => ({
      id: null,
      email: null,
      createdAt: null,

      setId: (id) => {
        set({ id });
      },

      setEmail: (email) => {
        set({ email });
      },

      setCreatedAt: (createdAt) => {
        set({ createdAt });
      },

      reset: () => {
        set({ id: null, email: null, createdAt: null });
      },
    }),
    {
      name: "userStorage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

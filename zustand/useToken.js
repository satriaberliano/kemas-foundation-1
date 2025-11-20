import { create } from "zustand";
import { persist } from "zustand/middleware";

const useToken = create(
  persist(
    (set) => ({
      authToken: false,
      setToken: () => set({ authToken: true }),
      removeToken: () => set({ authToken: false }),
    }),
    {
      name: "auth-storage",
    }
  )
);

export default useToken;

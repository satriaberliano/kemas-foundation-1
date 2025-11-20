import { create } from "zustand";

const useToken = create((set) => ({
  authToken: false,
  // setToken: () => set((state) => ({ authToken: state.authToken })),
  setToken: () => set({ authToken: true }),
  removeToken: () => set({ authToken: false }),
}));

export default useToken;

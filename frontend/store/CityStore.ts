import { create } from "zustand";

type CityState = {
  currentCity: string;
  setCurrentCity: (city: string) => void;
};

export const useCityStore = create<CityState>((set) => ({
  currentCity: "Jodhpur",
  setCurrentCity: (city) => set({ currentCity: city }),
}));

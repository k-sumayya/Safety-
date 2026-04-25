import { create } from "zustand";

interface Experience {
  id: string;
  role: string;
  duration: string;
  description: string;
}

interface OnboardingState {
  step: number;
  data: {
    photoUrl?: string;
    city?: string;
    bio?: string;
    skills: string[];
    certifications: string[]; // Mocked as file names or URLs
    experiences: Experience[];
  };
  setStep: (step: number) => void;
  updateData: (data: Partial<OnboardingState["data"]>) => void;
  addExperience: (exp: Experience) => void;
  removeExperience: (id: string) => void;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  step: 1,
  data: {
    skills: [],
    certifications: [],
    experiences: [],
  },
  setStep: (step) => set({ step }),
  updateData: (newData) =>
    set((state) => ({ data: { ...state.data, ...newData } })),
  addExperience: (exp) =>
    set((state) => ({
      data: { ...state.data, experiences: [...state.data.experiences, exp] },
    })),
  removeExperience: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        experiences: state.data.experiences.filter((e) => e.id !== id),
      },
    })),
}));

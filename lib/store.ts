import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Theme = 'light' | 'dark';
export type Language = 'ru' | 'en';

export type Profile = {
  avatar: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  role: 'writer' | 'developer' | 'designer' | 'product';
};

type ThemeState = {
  theme: Theme;
  setTheme: (next: Theme) => void;
  toggleTheme: () => void;
};

type LanguageState = {
  language: Language;
  setLanguage: (next: Language) => void;
};

type ProfileState = {
  profile: Profile;
  updateProfile: (next: Profile) => void;
  resetProfile: () => void;
};

export const defaultProfile: Profile = {
  avatar: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=800&q=80',
  firstName: 'Alua',
  lastName: 'Zholdykan',
  birthDate: '2005-07-15',
  role: 'product'
};

const storage = createJSONStorage(() => localStorage);

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'light',
      setTheme: (next) => set({ theme: next }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' }))
    }),
    { name: 'theme', storage }
  )
);

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'ru',
      setLanguage: (next) => set({ language: next })
    }),
    { name: 'language', storage }
  )
);

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: defaultProfile,
      updateProfile: (next) => set({ profile: next }),
      resetProfile: () => set({ profile: defaultProfile })
    }),
    { name: 'profile', storage }
  )
);

export function getAgeFromBirthDate(birthDate: string): number | null {
  if (!birthDate) return null;
  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const hasHadBirthday =
    now.getMonth() > birth.getMonth() ||
    (now.getMonth() === birth.getMonth() && now.getDate() >= birth.getDate());
  if (!hasHadBirthday) age -= 1;
  return age;
}


import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode
} from "react";
import i18n from "./i18n"; // ✅ use your i18n.ts here
import { Slot } from "expo-router";

// Define context type
type LanguageContextType = {
  language: string;
  setLanguage: (lang: string) => void;
};

// Create Language Context
const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
});

// Language Provider
export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState(i18n.locale);

  useEffect(() => {
    i18n.locale = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Hook to use language
export const useLanguage = () => useContext(LanguageContext);

// Translation function
export const t = (key: string) => i18n.t(key);

// ✅ Required layout default export
export default function Layout() {
  return (
    <LanguageProvider>
      <Slot />
    </LanguageProvider>
  );
}

"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "hi" | "gu";
export type Theme = "light" | "dark";

interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    courses: string;
    centers: string;
    contact: string;
    allSectors: string;
  };
  hero: {
    badge: string;
    headline: string;
    subtext: string;
    exploreCourses: string;
    contactUs: string;
    keyHighlights: string;
    skillSectors: string;
    practicalFocus: string;
    facultyMentors: string;
    placementSupport: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    explore: string;
    contactInfo: string;
    rights: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      courses: "Courses",
      centers: "Centers",
      contact: "Contact Us",
      allSectors: "All Sectors",
    },
    hero: {
      badge: "Skill Development & Education",
      headline: "Building Skilled Futures with Lakshya Foundation",
      subtext:
        "Committed to empowering youth with industry-aligned vocational training, practical skills, and career readiness.",
      exploreCourses: "Explore Courses",
      contactUs: "Contact Us",
      keyHighlights: "Key Highlights",
      skillSectors: "Skill Sectors",
      practicalFocus: "Practical Focus",
      facultyMentors: "Faculty & Mentors",
      placementSupport: "Placement Support",
    },
    footer: {
      tagline:
        "Empowering students and youth with industry-relevant skills, vocational training, and career guidance.",
      quickLinks: "Quick Links",
      explore: "Explore",
      contactInfo: "Contact Information",
      rights: "All rights reserved.",
    },
  },
  hi: {
    nav: {
      home: "होम",
      about: "हमारे बारे में",
      services: "सेवाएं",
      courses: "कोर्स",
      centers: "केंद्र",
      contact: "संपर्क करें",
      allSectors: "सभी सेक्टर",
    },
    hero: {
      badge: "कौशल विकास एवं शिक्षा",
      headline: "लक्ष्य फाउंडेशन के साथ कुशल भविष्य का निर्माण",
      subtext:
        "युवाओं को उद्योग-आधारित व्यावसायिक प्रशिक्षण, व्यावहारिक कौशल और करियर के लिए तैयार करने के लिए प्रतिबद्ध।",
      exploreCourses: "कोर्स देखें",
      contactUs: "संपर्क करें",
      keyHighlights: "मुख्य विशेषताएं",
      skillSectors: "कौशल क्षेत्र",
      practicalFocus: "प्रैक्टिकल प्रशिक्षण",
      facultyMentors: "अनुभवी प्रशिक्षक",
      placementSupport: "प्लेसमेंट सहायता",
    },
    footer: {
      tagline:
        "छात्रों और युवाओं को उद्योग-प्रासंगिक कौशल, व्यावसायिक प्रशिक्षण और करियर मार्गदर्शन के साथ सशक्त बनाना।",
      quickLinks: "त्वरित लिंक",
      explore: "अन्वेषण करें",
      contactInfo: "संपर्क जानकारी",
      rights: "सर्वाधिकार सुरक्षित।",
    },
  },
  gu: {
    nav: {
      home: "હોમ",
      about: "અમારા વિશે",
      services: "સેવાઓ",
      courses: "કોર્સ",
      centers: "કેન્દ્રો",
      contact: "સંપર્ક કરો",
      allSectors: "તમામ સેક્ટર",
    },
    hero: {
      badge: "કૌશલ્ય વિકાસ અને શિક્ષણ",
      headline: "લક્ષ્ય ફાઉન્ડેશન સાથે કૌશલ્યપૂર્ણ ભવિષ્યનું નિર્માણ",
      subtext:
        "યુવાનોને ઉદ્યોગ-અનુરૂપ વ્યાવસાયિક તાલીમ, પ્રેક્ટિકલ કૌશલ્ય અને કારકિર્દી માટે સજ્જ કરવા પ્રતિબદ્ધ.",
      exploreCourses: "કોર્સ જુઓ",
      contactUs: "સંપર્ક કરો",
      keyHighlights: "મુખ્ય વિશેષતાઓ",
      skillSectors: "કૌશલ્ય ક્ષેત્રો",
      practicalFocus: "પ્રેક્ટિકલ તાલીમ",
      facultyMentors: "નિષ્ણાત ફેકલ્ટી",
      placementSupport: "પ્લેસમેન્ટ સહાય",
    },
    footer: {
      tagline:
        "વિદ્યાર્થીઓ અને યુવાનોને ઉદ્યોગ-સંબંધિત કૌશલ્યો, વ્યાવસાયિક તાલીમ અને કારકિર્દી માર્ગદર્શન સાથે સશક્ત બનાવવું.",
      quickLinks: "ઝડપી લિંક્સ",
      explore: "વધુ જુઓ",
      contactInfo: "સંપર્ક માહિતી",
      rights: "સર્વાધિકાર સુરક્ષિત.",
    },
  },
};

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const savedTheme = localStorage.getItem("lakshya_theme") as Theme | null;
    if (savedTheme === "dark") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }
    const savedLang = localStorage.getItem("lakshya_lang") as Language | null;
    if (savedLang && ["en", "hi", "gu"].includes(savedLang)) {
      setLanguageState(savedLang);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      localStorage.setItem("lakshya_theme", next);
      return next;
    });
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("lakshya_lang", lang);
  };

  return (
    <AppContext.Provider
      value={{ theme, toggleTheme, language, setLanguage, t: translations[language] }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProvider");
  }
  return ctx;
}

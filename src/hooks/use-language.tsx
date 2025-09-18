
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { locales } from '@/lib/locales';

type LanguageContextType = {
  language: string;
  setLanguage: (language: string) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState('en-IN');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    try {
      const storedLang = localStorage.getItem('krishi-lang');
      if (storedLang && locales[storedLang]) {
        setLanguageState(storedLang);
      }
    } catch (error) {
      console.error("Could not retrieve language preference:", error);
    }
    setIsMounted(true);
  }, []);

  const setLanguage = (lang: string) => {
    if (locales[lang]) {
      setLanguageState(lang);
      try {
        localStorage.setItem('krishi-lang', lang);
      } catch (error) {
        console.error('Could not save language preference:', error);
      }
    }
  };

  const t = useCallback((key: string): string => {
    if (!isMounted) return ''; 
    const keys = key.split('.');
    let result: any = locales[language] || locales['en-IN'];
    for (const k of keys) {
      result = result?.[k];
      if (result === undefined) {
        // Fallback to English if key not found
        let fallbackResult: any = locales['en-IN'];
        for (const fk of keys) {
            fallbackResult = fallbackResult?.[fk];
        }
        return fallbackResult || key;
      }
    }
    return result || key;
  }, [language, isMounted]);

  if (!isMounted) {
    return null;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

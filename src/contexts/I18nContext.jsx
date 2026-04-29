import { createContext, useContext, useState, useEffect } from 'react';
import enLocale from '../i18n/locales/en.json';
import zhLocale from '../i18n/locales/zh.json';

const locales = {
  en: enLocale,
  zh: zhLocale
};

const I18nContext = createContext(null);

export const I18nProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  const [translations, setTranslations] = useState(enLocale);

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const result = await browser.storage.sync.get('language');
        const storedLanguage = result?.language;
        if (storedLanguage && locales[storedLanguage]) {
          setLanguage(storedLanguage);
          setTranslations(locales[storedLanguage]);
        }
      } catch (error) {
        console.error('Failed to load language:', error);
      }
    };

    loadLanguage();
  }, []);

  const t = (key, params = {}) => {
    let text = key.split('.').reduce((obj, k) => obj?.[k], translations) || key;

    Object.keys(params).forEach(param => {
      text = text.replace(`{${param}}`, params[param]);
    });

    return text;
  };

  const changeLanguage = async (newLanguage) => {
    if (locales[newLanguage]) {
      setLanguage(newLanguage);
      setTranslations(locales[newLanguage]);
      await browser.storage.sync.set({ language: newLanguage });
    }
  };

  const value = {
    language,
    t,
    setLanguage: changeLanguage
  };

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18nContext = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18nContext must be used within I18nProvider');
  }
  return context;
};
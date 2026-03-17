import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      dashboard: 'Dashboard',
      map: 'Map',
      projects: 'Projects',
      addProject: 'Add Project',
      inquiries: 'Inquiries',
      account: 'Account'
    }
  },
  ar: {
    translation: {
      dashboard: 'لوحة التحكم',
      map: 'خريطة',
      projects: 'المشاريع',
      addProject: 'إضافة مشروع',
      inquiries: 'الاستفسارات',
      account: 'الحساب'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;










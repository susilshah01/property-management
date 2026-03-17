import { Select } from 'antd';
import i18n from './index';

export const LanguageSwitcher = () => {
  return (
    <Select
      size="small"
      style={{ width: 120 }}
      value={i18n.language.startsWith('ar') ? 'ar' : 'en'}
      onChange={(lng) => i18n.changeLanguage(lng)}
      options={[
        { label: 'ENG', value: 'en' },
        { label: 'العربية', value: 'ar' }
      ]}
    />
  );
};










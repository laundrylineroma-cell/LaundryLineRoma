import { useTranslation } from 'react-i18next';

/**
 * Helper function to get localized text from db.json data
 * Returns the Italian version if language is 'it', otherwise returns English
 */
export function useLocalizedText() {
  const { i18n } = useTranslation();
  const isItalian = i18n.language === 'it';

  const getText = (text: string, italianText?: string) => {
    if (isItalian && italianText) {
      return italianText;
    }
    return text;
  };

  const getTextArray = (textArray: string[], italianTextArray?: string[]) => {
    if (isItalian && italianTextArray) {
      return italianTextArray;
    }
    return textArray;
  };

  return { getText, getTextArray, isItalian };
}

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { LanguageContext, readStoredLanguage, translate } from './i18nCore';

/**
 * Bilingual layer for the app.
 *
 * - UI chrome (nav, headings, controls, status, labels) is translated in
 *   i18nCore.js.
 * - Teaching copy (SLIDES / ASSIGNMENTS in src/data/courseData.js hold well over
 *   a thousand strings) is authored in English and is not machine translated
 *   here; the interface says so rather than pretending.
 */

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() =>
    typeof window === 'undefined' ? 'en' : readStoredLanguage()
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('epr.lang', lang);
    } catch {
      // storage unavailable: the choice still holds for this session
    }
  }, [lang]);

  const t = useCallback((key, vars) => translate(lang, key, vars), [lang]);

  const value = useMemo(
    () => ({ lang, setLang, toggle: () => setLang((l) => (l === 'en' ? 'vi' : 'en')), t }),
    [lang, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

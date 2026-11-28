import React from 'react';
import { useI18n } from '../lib/useI18n';
import { LANGUAGES } from '../lib/i18nCore';

/**
 * A two-option segmented control. Two buttons rather than a switch: with two
 * named languages a switch does not say which side is which, and screen
 * readers would need the label spelled out anyway.
 */
export default function LanguageToggle({ compact = false }) {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      className="lang-toggle"
      role="group"
      aria-label={t('app.languageLabel')}
      title={t('app.languageHint')}
    >
      {LANGUAGES.map((option) => {
        const isActive = option.code === lang;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLang(option.code)}
            aria-pressed={isActive}
            className={`lang-option${isActive ? ' is-active' : ''}`}
            lang={option.code}
          >
            {compact ? option.short : option.label}
          </button>
        );
      })}
    </div>
  );
}

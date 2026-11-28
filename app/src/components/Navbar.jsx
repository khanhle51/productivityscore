import React from 'react';
import {
  Columns3,
  TrendingUp,
  HelpCircle,
  Presentation,
  Terminal
} from 'lucide-react';
import { useI18n } from '../lib/useI18n';
import LanguageToggle from './LanguageToggle';

export default function Navbar({ activeTab, setActiveTab, facilitatorMode, setFacilitatorMode }) {
  const { t } = useI18n();
  const navItems = [
    { id: 'classroom', label: t('nav.slides'), detail: t('nav.slidesDetail'), icon: Presentation },
    { id: 'notebook', label: t('nav.notebook'), detail: t('nav.notebookDetail'), icon: Terminal },
    { id: 'predictor', label: t('nav.predictor'), detail: t('nav.predictorDetail'), icon: TrendingUp },
    { id: 'quizzes', label: t('nav.quiz'), detail: t('nav.quizDetail'), icon: HelpCircle }
  ];

  return (
    <header className="site-header">
      <div className="site-header-inner">
        {/* Wordmark: the name in the display face, one label beside it */}
        <div className="brand">
          <a
            href="#main"
            className="brand-mark"
            aria-label={t('app.title')}
            style={{ borderRadius: 'var(--radius-sm)' }}
          >
            <Columns3 size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
          <div className="brand-copy">
            <span className="brand-name">{t('app.title')}</span>
            <span className="brand-sub">{t('app.subtitle')}</span>
          </div>
        </div>

        {/* Tab rail */}
        <nav className="tab-rail" aria-label={t('nav.sections')}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`tab${isActive ? ' is-active' : ''}`}
              >
                <Icon size={14} strokeWidth={2} aria-hidden="true" />
                <span>{item.label}</span>
                <span className="tab-detail">{item.detail}</span>
              </button>
            );
          })}
        </nav>

        {/* Facilitator switch */}
        <button
          type="button"
          onClick={() => setFacilitatorMode(!facilitatorMode)}
          aria-pressed={facilitatorMode}
          className={`switch${facilitatorMode ? ' is-on' : ''}`}
          title={t('nav.facilitatorHint')}
        >
          <span className="switch-track" aria-hidden="true">
            <span className="switch-knob" />
          </span>
          <span className="switch-label">
            {t('nav.facilitator')}
            <span className="switch-state">
              {facilitatorMode ? t('nav.on') : t('nav.off')}
            </span>
          </span>
        </button>

        <LanguageToggle compact />
      </div>
    </header>
  );
}

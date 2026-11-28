import React from 'react';
import {
  Columns3,
  TrendingUp,
  HelpCircle,
  Presentation,
  Terminal
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, facilitatorMode, setFacilitatorMode }) {
  const navItems = [
    { id: 'classroom', label: 'Slides', detail: '23 slides', icon: Presentation },
    { id: 'notebook', label: 'Notebook', detail: '.ipynb runner', icon: Terminal },
    { id: 'predictor', label: 'Predictor', detail: '9 features', icon: TrendingUp },
    { id: 'quizzes', label: 'Quiz', detail: '115 checks', icon: HelpCircle }
  ];

  return (
    <header className="site-header">
      <div className="site-header-inner">
        {/* Wordmark: the name in the display face, one label beside it */}
        <div className="brand">
          <a
            href="#main"
            className="brand-mark"
            aria-label="Employee Productivity Predictor, back to the top"
            style={{ borderRadius: 'var(--radius-sm)' }}
          >
            <Columns3 size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
          <div className="brand-copy">
            <span className="brand-name">Employee Productivity Predictor</span>
            <span className="brand-sub">NumPy and linear regression, in the browser</span>
          </div>
        </div>

        {/* Tab rail */}
        <nav className="tab-rail" aria-label="Sections">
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
          title="Reveal quiz answers, delivery talking points and benchmark solutions"
        >
          <span className="switch-track" aria-hidden="true">
            <span className="switch-knob" />
          </span>
          <span className="switch-label">
            Facilitator
            <span className="switch-state">{facilitatorMode ? 'on' : 'off'}</span>
          </span>
        </button>
      </div>
    </header>
  );
}

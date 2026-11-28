import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { LanguageContext } from '../lib/i18nCore';

export default class ErrorBoundary extends React.Component {
  static contextType = LanguageContext;

  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          maxWidth: '800px',
          margin: '40px auto',
          padding: '32px',
          backgroundColor: 'var(--paper)',
          borderRadius: 'var(--radius-lg)',
          border: '1.5px solid var(--accent-orange-border)',
          boxShadow: 'var(--shadow-md)',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'inline-flex',
            padding: '12px',
            borderRadius: '50%',
            backgroundColor: 'var(--accent-orange-light)',
            color: 'var(--accent-orange)',
            marginBottom: '16px'
          }}>
            <AlertTriangle size={32} />
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-main)', marginBottom: '8px' }}>
            {(this.context && this.context.t('error.title')) || 'Something went wrong rendering this slide'}
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '20px' }}>
            {this.state.error?.message ||
              (this.context && this.context.t('error.fallback')) ||
              'An unexpected error occurred.'}
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, error: null });
              window.location.reload();
            }}
            className="btn btn-primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <RefreshCw size={16} />
            <span>{(this.context && this.context.t('error.reload')) || 'Reload slide'}</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

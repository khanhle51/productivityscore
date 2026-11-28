import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import ClassroomWorkspace from './components/ClassroomWorkspace';
import ColabNotebook from './components/ColabNotebook';
import ProductivityPredictor from './components/ProductivityPredictor';
import QuizPollHub from './components/QuizPollHub';
import ErrorBoundary from './components/ErrorBoundary';
import { assetUrl } from './lib/assetUrl';
import { Database } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('classroom');
  const [facilitatorMode, setFacilitatorMode] = useState(false);
  const [selectedQuizSlide, setSelectedQuizSlide] = useState(null);

  // Global Pyodide WebAssembly Instance (Loads once & mounts CSV)
  const pyodideRef = useRef(null);
  const [pyodideStatus, setPyodideStatus] = useState('Initializing Python Engine...');
  const [pyodideReady, setPyodideReady] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const init = async () => {
      try {
        // Wait for Pyodide Script to Load
        if (!window.loadPyodide) {
          throw new Error('Pyodide script not loaded from CDN yet');
        }

        try {
          setPyodideStatus('Loading Pyodide WebAssembly...');
          const py = await window.loadPyodide({
            indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'
          });
          setPyodideStatus('Loading NumPy, Scikit-Learn, Matplotlib & Pandas...');
          const corePackages = ['numpy', 'scikit-learn', 'matplotlib', 'pandas'];
          for (const pkg of corePackages) {
            try {
              setPyodideStatus(`Loading ${pkg}...`);
              await py.loadPackage(pkg);
            } catch (pkgErr) {
              console.warn(`Notice while loading ${pkg}:`, pkgErr);
            }
          }

          // Compatibility Shims & Mocks for Jupyter / Colab notebooks
          try {
            await py.runPythonAsync(`
import sys, types

# 2. Mock google.colab in WebAssembly
if 'google.colab' not in sys.modules:
    colab = types.ModuleType('google.colab')
    files = types.ModuleType('google.colab.files')
    files.upload = lambda: {}
    colab.files = files
    sys.modules['google.colab'] = colab
    sys.modules['google.colab.files'] = files

# 3. Headless matplotlib backend for in-browser rendering
try:
    import matplotlib
    matplotlib.use('Agg')
except Exception:
    pass
`);
          } catch (shimErr) {
            console.warn('Shim initialization notice:', shimErr);
          }

          // Mount dataset
          try {
            const resp = await fetch(assetUrl('employee_productivity_data.csv'));
            if (resp.ok) {
              const csvText = await resp.text();
              py.FS.writeFile('employee_productivity_data.csv', csvText);
            }
          } catch (e) {
            console.warn('Dataset mount notice:', e);
          }

          pyodideRef.current = py;
          if (isMounted) {
            setPyodideReady(true);
            setPyodideStatus('NumPy, Scikit-Learn & Matplotlib Engine Ready');
          }
        } catch (err) {
          if (isMounted) {
            setPyodideReady(true);
            setPyodideStatus('Client Simulation Engine Ready');
          }
        }
      } catch (err) {
        if (isMounted) {
          setPyodideReady(true);
          setPyodideStatus('Client Simulation Engine Ready');
        }
      }
    }
    init();
    return () => { isMounted = false; }
  }, []);

  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">Skip to content</a>

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        facilitatorMode={facilitatorMode}
        setFacilitatorMode={setFacilitatorMode}
      />

      {facilitatorMode && (
        <div className="facilitator-band" role="status">
          <span className="facilitator-band-mark" aria-hidden="true" />
          <span>
            Facilitator mode is on. Answers, statistical rankings and classroom talking points are visible.
          </span>
        </div>
      )}

      <main id="main" className="app-main">
        <ErrorBoundary>
          {activeTab === 'classroom' && (
            <ClassroomWorkspace
              facilitatorMode={facilitatorMode}
              onNavigateToQuizzes={(slideIdx) => {
                setSelectedQuizSlide(slideIdx);
                setActiveTab('quizzes');
              }}
              onNavigateToNotebook={() => setActiveTab('notebook')}
            />
          )}

          {activeTab === 'notebook' && (
            <div className="page-frame">
              <ColabNotebook
                pyodideRef={pyodideRef}
                pyodideStatus={pyodideStatus}
              />
            </div>
          )}

          {activeTab === 'predictor' && (
            <ProductivityPredictor />
          )}

          {activeTab === 'quizzes' && (
            <QuizPollHub
              facilitatorMode={facilitatorMode}
              initialSlideIndex={selectedQuizSlide}
            />
          )}
        </ErrorBoundary>
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-block">
            <span className="label footer-label">
              <Database size={12} aria-hidden="true" style={{ marginRight: '6px', verticalAlign: '-1px' }} />
              dataset
            </span>
            <p>
              6,000 employee-months across 9 permanent features, 5,838 complete records.
              Benchmark capacity 160 tasks a month, scored 100.
            </p>
          </div>

          <dl className="footer-facts">
            <div>
              <dt>Engine</dt>
              <dd>Pyodide, in browser</dd>
            </div>
            <div>
              <dt>Model</dt>
              <dd>Linear regression</dd>
            </div>
            <div>
              <dt>Pyodide</dt>
              <dd
                className="tabular"
                title={pyodideReady ? 'Python engine loaded' : 'Python engine loading'}
              >
                {pyodideReady ? 'ready' : 'loading'}
              </dd>
            </div>
          </dl>
        </div>
      </footer>
    </div>
  );
}

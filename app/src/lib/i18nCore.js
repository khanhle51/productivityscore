/**
 * Dictionary, languages and pure helpers. Deliberately free of components so it
 * can be imported anywhere without pulling the provider in.
 */
import { createContext } from 'react';

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'vi', label: 'Tiếng Việt', short: 'VI' }
];

export const STORAGE_KEY = 'epr.lang';

export const UI = {
  en: {
    'app.title': 'Employee Productivity Predictor',
    'app.subtitle': 'NumPy and linear regression, in the browser',
    'app.tagline': 'NumPy basics and linear regression',
    'app.skip': 'Skip to content',
    'app.languageLabel': 'Language',
    'app.languageHint': 'Switch the interface between English and Vietnamese',

    'nav.slides': 'Slides',
    'nav.slidesDetail': '23 slides',
    'nav.notebook': 'Notebook',
    'nav.notebookDetail': '.ipynb runner',
    'nav.predictor': 'Predictor',
    'nav.predictorDetail': '9 features',
    'nav.quiz': 'Quiz',
    'nav.quizDetail': '115 checks',
    'nav.sections': 'Sections',
    'nav.facilitator': 'Facilitator',
    'nav.on': 'on',
    'nav.off': 'off',
    'nav.facilitatorHint': 'Reveal quiz answers, delivery talking points and benchmark solutions',

    'banner.facilitator':
      'Facilitator mode is on. Answers, statistical rankings and classroom talking points are visible.',
    'banner.contentEnglish':
      'The interface is in Vietnamese. Slide text, quizzes and code comments are still the English edition.',

    'footer.datasetLabel': 'dataset',
    'footer.datasetBody':
      '6,000 employee-months across 9 permanent features, 5,838 complete records. Benchmark capacity 160 tasks a month, scored 100.',
    'footer.engine': 'Engine',
    'footer.engineValue': 'Pyodide, in browser',
    'footer.model': 'Model',
    'footer.modelValue': 'Linear regression',
    'footer.pyodide': 'Pyodide',
    'footer.ready': 'ready',
    'footer.loading': 'loading',

    'classroom.slideOf': 'Slide {index} of {total}',
    'classroom.jump': 'Slide {index}: {title}',
    'classroom.copyCode': 'Copy Python code to clipboard',
    'classroom.copied': 'Copied',
    'classroom.hideGuide': 'Hide facilitator guide',
    'classroom.showGuide': 'Show facilitator guide',
    'classroom.talkingPoints': 'Facilitator talking points',
    'classroom.quizCta': 'Take slide {index} quiz ({count})',
    'classroom.quizHint': 'Open the interactive quizzes and polls for this slide',
    'classroom.notebookCta': 'Open in notebook runner',
    'classroom.notebookHint': 'Open the dedicated notebook runner tab',
    'classroom.keys': 'Left and right arrow keys move between slides',
    'classroom.codeHeading': 'Python and NumPy code',

    'quiz.mastery': 'Mastery score',
    'quiz.correct': 'correct',
    'quiz.accuracy': '{percent}% accuracy ({answered} answered)',
    'quiz.assignments': 'Assignments, 100 marks',

    'predictor.r2Label': 'R² on held-out months',
    'predictor.r2Note': 'past the 0.75 target',
    'predictor.rmseLabel': 'RMSE, held-out months',
    'predictor.rmseNote': 'against a 9.1 baseline',

    'notebook.insertCell': 'Insert a read_csv cell',
    'notebook.loadSample': 'Load the sample notebook',
    'notebook.uploadAnother': 'Upload another notebook',

    'error.title': 'Something went wrong rendering this slide',
    'error.fallback': 'An unexpected error occurred.',
    'error.reload': 'Reload slide',

    'status.languageChanged': 'Interface language: {language}',
    'engine.initializing': 'Initializing Python engine…',
    'engine.loadingPyodide': 'Loading Pyodide WebAssembly…',
    'engine.loadingPackages': 'Loading NumPy, Scikit-Learn, Matplotlib and Pandas…',
    'engine.loadingPackage': 'Loading {pkg}…',
    'engine.ready': 'NumPy, Scikit-Learn and Matplotlib engine ready',
    'engine.fallback': 'Client simulation engine ready',
    'engine.wait': 'The Python engine is still starting. Wait a moment and run again.'
  },

  vi: {
    'app.title': 'Dự đoán Năng suất Nhân viên',
    'app.subtitle': 'NumPy và hồi quy tuyến tính, chạy ngay trong trình duyệt',
    'app.tagline': 'Căn bản NumPy và hồi quy tuyến tính',
    'app.skip': 'Chuyển tới nội dung chính',
    'app.languageLabel': 'Ngôn ngữ',
    'app.languageHint': 'Đổi giao diện giữa tiếng Anh và tiếng Việt',

    'nav.slides': 'Bài giảng',
    'nav.slidesDetail': '23 slide',
    'nav.notebook': 'Notebook',
    'nav.notebookDetail': 'chạy .ipynb',
    'nav.predictor': 'Dự đoán',
    'nav.predictorDetail': '9 biến số',
    'nav.quiz': 'Trắc nghiệm',
    'nav.quizDetail': '115 câu',
    'nav.sections': 'Các phần',
    'nav.facilitator': 'Giảng viên',
    'nav.on': 'bật',
    'nav.off': 'tắt',
    'nav.facilitatorHint': 'Hiện đáp án, gợi ý giảng dạy và lời giải mẫu',

    'banner.facilitator':
      'Chế độ giảng viên đang bật. Đáp án, xếp hạng thống kê và gợi ý giảng dạy đang được hiển thị.',
    'banner.contentEnglish':
      'Giao diện đang ở tiếng Việt. Nội dung slide, câu hỏi và chú thích mã vẫn là bản tiếng Anh.',

    'footer.datasetLabel': 'dữ liệu',
    'footer.datasetBody':
      '6.000 tháng-công nhân viên trên 9 biến số cố định, 5.838 bản ghi đầy đủ. Định mức 160 đầu việc mỗi tháng, quy về điểm 100.',
    'footer.engine': 'Bộ máy',
    'footer.engineValue': 'Pyodide, chạy trong trình duyệt',
    'footer.model': 'Mô hình',
    'footer.modelValue': 'Hồi quy tuyến tính',
    'footer.pyodide': 'Pyodide',
    'footer.ready': 'sẵn sàng',
    'footer.loading': 'đang tải',

    'classroom.slideOf': 'Slide {index} / {total}',
    'classroom.jump': 'Slide {index}: {title}',
    'classroom.copyCode': 'Sao chép mã Python',
    'classroom.copied': 'Đã sao chép',
    'classroom.hideGuide': 'Ẩn hướng dẫn giảng dạy',
    'classroom.showGuide': 'Hiện hướng dẫn giảng dạy',
    'classroom.talkingPoints': 'Gợi ý giảng dạy',
    'classroom.quizCta': 'Làm trắc nghiệm slide {index} ({count} câu)',
    'classroom.quizHint': 'Mở bộ câu hỏi và bình chọn của slide này',
    'classroom.notebookCta': 'Mở trong Notebook',
    'classroom.notebookHint': 'Mở tab Notebook riêng',
    'classroom.keys': 'Dùng phím mũi tên trái và phải để chuyển slide',
    'classroom.codeHeading': 'Mã Python và NumPy',

    'quiz.mastery': 'Điểm nắm bài',
    'quiz.correct': 'đúng',
    'quiz.accuracy': 'Chính xác {percent}% ({answered} câu đã làm)',
    'quiz.assignments': 'Bài tập, 100 điểm',

    'predictor.r2Label': 'R² trên tập kiểm tra',
    'predictor.r2Note': 'vượt mốc 0,75',
    'predictor.rmseLabel': 'RMSE, tập kiểm tra',
    'predictor.rmseNote': 'so với mốc 9,1',

    'notebook.insertCell': 'Chèn ô read_csv',
    'notebook.loadSample': 'Mở notebook mẫu',
    'notebook.uploadAnother': 'Tải lên notebook khác',

    'error.title': 'Có lỗi khi hiển thị slide này',
    'error.fallback': 'Đã xảy ra lỗi ngoài dự kiến.',
    'error.reload': 'Tải lại slide',

    'status.languageChanged': 'Ngôn ngữ giao diện: {language}',
    'engine.initializing': 'Đang khởi động bộ máy Python…',
    'engine.loadingPyodide': 'Đang tải Pyodide WebAssembly…',
    'engine.loadingPackages': 'Đang tải NumPy, Scikit-Learn, Matplotlib và Pandas…',
    'engine.loadingPackage': 'Đang tải {pkg}…',
    'engine.ready': 'Bộ máy NumPy, Scikit-Learn và Matplotlib đã sẵn sàng',
    'engine.fallback': 'Bộ máy mô phỏng trên máy khách đã sẵn sàng',
    'engine.wait': 'Bộ máy Python vẫn đang khởi động. Chờ một chút rồi chạy lại.'
  }
};

export function interpolate(template, vars) {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match
  );
}

export function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'vi') return stored;
  } catch {
    // private mode or storage disabled: fall through to the browser language
  }
  const browser = (typeof navigator !== 'undefined' && navigator.language) || 'en';
  return browser.toLowerCase().startsWith('vi') ? 'vi' : 'en';
}

export function translate(lang, key, vars) {
  const table = UI[lang] || UI.en;
  const value = table[key] ?? UI.en[key];
  if (value == null) return key;
  return interpolate(value, vars);
}

export const LanguageContext = createContext(null);

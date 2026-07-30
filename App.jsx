import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './shell/components/Header';
import Footer from './shell/components/Footer';
import PricingSection from './shell/components/PricingSection';
import FaqSection from './shell/components/FaqSection';

// Each tool is its own chunk, only downloaded when a visitor actually opens
// that tool's page. With 50-60 tools planned, this is what keeps the first
// page load small instead of shipping every tool's code up front.
const PdfToolsPage = lazy(() => import('./tools/pdf-tools/PdfToolsPage'));
const PhotoEditorPage = lazy(() => import('./tools/photo-editor/PhotoEditorPage'));
const VectorEditorPage = lazy(() => import('./tools/vector-editor/VectorEditorPage'));
const VideoEditorPage = lazy(() => import('./tools/video-editor/VideoEditorPage'));
const AudioTrimmerPage = lazy(() => import('./tools/audio-trimmer/AudioTrimmerPage'));
const BatchResizePage = lazy(() => import('./tools/batch-resize/BatchResizePage'));
const SocialPostMakerPage = lazy(() => import('./tools/social-post-maker/SocialPostMakerPage'));
const WordCounterPage = lazy(() => import('./tools/word-counter/WordCounterPage'));

// Single place to register a tool's route. To add a new tool: create its
// Page wrapper (Tool + HowItWorks, see tools/pdf-tools/PdfToolsPage.jsx for
// the pattern — or run `node scripts/create-tool.js <slug> <Name> "<label>"`),
// lazy-import it above, and add one line here.
const TOOL_ROUTES = [
  { path: '/', Page: PdfToolsPage },
  { path: '/photo-editor', Page: PhotoEditorPage },
  { path: '/vector-editor', Page: VectorEditorPage },
  { path: '/video-editor', Page: VideoEditorPage },
  { path: '/audio-trimmer', Page: AudioTrimmerPage },
  { path: '/batch-resize', Page: BatchResizePage },
  { path: '/social-post-maker', Page: SocialPostMakerPage },
  { path: '/word-counter', Page: WordCounterPage },
];

function RouteFallback() {
  // Deliberately minimal — this only flashes for the brief moment a tool
  // chunk is downloading, so it shouldn't fight for attention.
  return (
    <div className="wrap" style={{ padding: '96px 0', textAlign: 'center', color: 'var(--text-3)' }}>
      …
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {TOOL_ROUTES.map(({ path, Page }) => (
            <Route key={path} path={path} element={<Page />} />
          ))}
        </Routes>
      </Suspense>
      <PricingSection />
      <FaqSection />
      <Footer />
    </BrowserRouter>
  );
}

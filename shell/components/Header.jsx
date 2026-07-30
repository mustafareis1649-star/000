import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import LanguageSelector from './LanguageSelector';
import { useAuth } from '../auth/AuthContext';

export default function Header() {
  const { t, lang } = useI18n();
  const { user, signIn } = useAuth();

  // Client-side navigation now (no full page reload), but the language
  // still travels in the URL as ?lang= so links stay shareable and the
  // right language loads on a hard refresh or direct visit.
  const withLang = (path) => `${path}?lang=${lang}`;

  return (
    <header>
      <div className="wrap">
        <nav>
          <div className="logo">
            <span className="mark">
              <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
                <path d="M10 1 L18 6 L10 11 L2 6 Z" fill="#fff" opacity="0.95" />
                <path d="M10 7 L18 12 L10 17 L2 12 Z" fill="#fff" opacity="0.6" />
              </svg>
            </span>
            itdocsy
          </div>
          <div className="nav-links">
            <Link to={withLang('/')}>{t('nav_pdf_tools')}</Link>
            <Link to={withLang('/photo-editor')}>{t('nav_photo_editor')}</Link>
            <Link to={withLang('/vector-editor')}>{t('nav_vector_editor')}</Link>
            <Link to={withLang('/video-editor')}>{t('nav_video_editor')}</Link>
            <Link to={withLang('/audio-trimmer')}>{t('nav_audio_trimmer')}</Link>
            <Link to={withLang('/batch-resize')}>{t('nav_batch_resize')}</Link>
            <Link to={withLang('/social-post-maker')}>{t('nav_social_post_maker')}</Link>
            <Link to={withLang('/word-counter')}>{t('nav_word_counter')}</Link>
            <a href="#pricing">{t('nav_pricing')}</a>
          </div>
          <div className="nav-cta">
            <LanguageSelector />
            {user ? (
              <span className="btn btn-ghost">{user.name}</span>
            ) : (
              <a href="#" className="btn btn-ghost" onClick={(e) => { e.preventDefault(); signIn(); }}>
                {t('nav_signin')}
              </a>
            )}
            <a href="#pricing" className="btn btn-ink">
              {t('nav_cta')}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

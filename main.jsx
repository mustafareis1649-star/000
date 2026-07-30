import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { I18nProvider } from './shell/i18n/I18nContext';
import { AuthProvider } from './shell/auth/AuthContext';
import App from './App';
import './styles/style.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <I18nProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </I18nProvider>
  </StrictMode>,
);

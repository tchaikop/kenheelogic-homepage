import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { AuthProvider } from './auth/AuthProvider';
import './styles/variables.css';
import './styles/global.css';
import './styles/hero-minimal.css';
import './styles/engine-panorama.css';
import './styles/book-archive.css';
import './styles/premium-ip.css';
import './styles/alley-core-engine.css';
import './styles/alley-visual-overrides.css';
import './styles/ip-engine-section.css';
import './styles/ip-strategy-platform-banner.css';
import './styles/ip-terrain.css';
import './styles/ip-archive-visual.css';
import './styles/ip-future-radar.css';
import './styles/ip-terrain-cleanup.css';
import './styles/ip-hero-refinement.css';
import './styles/specification-platform-concept.css';
import './styles/strategic-ip-lab-page.css';
import './styles/premium-preview.css';
import './styles/platform-preview.css';
import './styles/audiobook.css';
import './styles/audio-cover-sprite.css';
import './styles/membership.css';
import './styles/membership-package-fixes.css';
import './styles/collaboration.css';
import './styles/company-card-links.css';
import './styles/gold-commercialization-case.css';
import './styles/representative.css';
import './styles/contact.css';
import './styles/robot-chat.css';
import './styles/board.css';
import './styles/board-extra.css';
import './styles/auth.css';
import './styles/home-color-refresh.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider><App /></AuthProvider>
  </StrictMode>,
);

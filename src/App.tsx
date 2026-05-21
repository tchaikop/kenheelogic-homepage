import { AccessGate } from './components/auth/AccessGate';
import { PageShell } from './components/layout/PageShell';
import { AdminPage } from './components/pages/AdminPage';
import { AlleyPatentStrategyPage } from './components/pages/AlleyPatentStrategyPage';
import { BoardPage } from './components/pages/BoardPage';
import { LoginPage } from './components/pages/LoginPage';
import { MembershipCheckoutPage } from './components/pages/MembershipCheckoutPage';
import { PremiumAudiobookPage } from './components/pages/PremiumAudiobookPage';
import { PremiumPatentPortfolioPage } from './components/pages/PremiumPatentPortfolioPage';
import { SignupPage } from './components/pages/SignupPage';
import { AudioBriefingSection } from './components/sections/AudioBriefingSection';
import { BookArchiveSection } from './components/sections/BookArchiveSection';
import { CollaborationSection } from './components/sections/CollaborationSection';
import { CompanyIntroSection } from './components/sections/CompanyIntroSection';
import { ContactSection } from './components/sections/ContactSection';
import { HeroSection } from './components/sections/HeroSection';
import { IPRoadmapSection } from './components/sections/IPRoadmapSection';
import { MembershipPreviewSection } from './components/sections/MembershipPreviewSection';
import { PatentsSection } from './components/sections/PatentsSection';
import { RepresentativeSection } from './components/sections/RepresentativeSection';
import { FloatingChatWidget } from './components/widgets/FloatingChatWidget';

function App() {
  if (window.location.pathname === '/admin') {
    return (
      <AccessGate area="admin">
        <AdminPage />
      </AccessGate>
    );
  }

  if (window.location.pathname === '/premium/ip-portfolio') {
    return (
      <AccessGate area="premiumIpPortfolio">
        <PremiumPatentPortfolioPage />
      </AccessGate>
    );
  }

  if (window.location.pathname === '/premium/alley-patent-strategy') {
    return (
      <AccessGate area="alleyPatentStrategy">
        <AlleyPatentStrategyPage />
      </AccessGate>
    );
  }

  if (window.location.pathname === '/premium/audiobook') {
    return (
      <AccessGate area="premiumAudiobook">
        <PremiumAudiobookPage />
      </AccessGate>
    );
  }

  if (window.location.pathname === '/membership/checkout') {
    return <MembershipCheckoutPage />;
  }

  if (window.location.pathname === '/board') {
    return (
      <AccessGate area="board">
        <BoardPage />
      </AccessGate>
    );
  }

  if (window.location.pathname === '/login') {
    return <LoginPage />;
  }

  if (window.location.pathname === '/signup') {
    return <SignupPage />;
  }

  return (
    <PageShell>
      <HeroSection />
      <CompanyIntroSection />
      <IPRoadmapSection />
      <BookArchiveSection />
      <PatentsSection />
      <AudioBriefingSection />
      <MembershipPreviewSection />
      <CollaborationSection />
      <RepresentativeSection />
      <ContactSection />
      <FloatingChatWidget />
    </PageShell>
  );
}

export default App;

import { PageShell } from './components/layout/PageShell';
import { AlleyPatentStrategyPage } from './components/pages/AlleyPatentStrategyPage';
import { BoardPage } from './components/pages/BoardPage';
import { BoardPostPage } from './components/pages/BoardPostPage';
import { GoldIpCommercializationPage } from './components/pages/GoldIpCommercializationPage';
import { LoginPage } from './components/pages/LoginPage';
import { MembershipCheckoutPage } from './components/pages/MembershipCheckoutPage';
import { PlatformDemoPreviewPage } from './components/pages/PlatformDemoPreviewPage';
import { PremiumAudiobookPage } from './components/pages/PremiumAudiobookPage';
import { PremiumPatentPortfolioPage } from './components/pages/PremiumPatentPortfolioPage';
import { SignupPage } from './components/pages/SignupPage';
import { ResetPasswordPage } from './components/pages/ResetPasswordPage';
import { SpecificationPlatformConceptPage } from './components/pages/SpecificationPlatformConceptPage';
import { StrategicIpLabPage } from './components/pages/StrategicIpLabPage';
import { AudioBriefingSection } from './components/sections/AudioBriefingSection';
import { BookArchiveSection } from './components/sections/BookArchiveSection';
import { CollaborationSection } from './components/sections/CollaborationSection';
import { CompanyIntroSection } from './components/sections/CompanyIntroSection';
import { ContactSection } from './components/sections/ContactSection';
import { HeroSection } from './components/sections/HeroSection';
import { IPEngineSection } from './components/sections/IPEngineSection';
import { MembershipPreviewSection } from './components/sections/MembershipPreviewSection';
import { RepresentativeSection } from './components/sections/RepresentativeSection';
import { InternalPlatformLinkNormalizer } from './components/utility/InternalPlatformLinkNormalizer';
import { FloatingChatWidget } from './components/widgets/FloatingChatWidget';

function App() {
  if (window.location.pathname === '/strategic-ip-lab' || window.location.pathname === '/strategic-ip-lab/') {
    return <StrategicIpLabPage />;
  }

  if (window.location.pathname === '/cases/gold-ip-commercialization') {
    return <GoldIpCommercializationPage />;
  }

  if (window.location.pathname === '/premium/platform-demo' || window.location.pathname === '/premium/ip-strategy-platform') {
    return <PlatformDemoPreviewPage />;
  }

  if (window.location.pathname === '/premium/specification-platform-concept') {
    return (
      <>
        <InternalPlatformLinkNormalizer />
        <SpecificationPlatformConceptPage />
      </>
    );
  }

  if (window.location.pathname === '/premium/ip-portfolio') {
    return <PremiumPatentPortfolioPage />;
  }

  if (window.location.pathname === '/premium/alley-patent-strategy') {
    return (
      <>
        <InternalPlatformLinkNormalizer />
        <AlleyPatentStrategyPage />
      </>
    );
  }

  if (window.location.pathname === '/premium/audiobook') {
    return <PremiumAudiobookPage />;
  }

  if (window.location.pathname === '/membership/checkout') {
    return <MembershipCheckoutPage />;
  }

  if (window.location.pathname.startsWith('/board/')) {
    return <BoardPostPage />;
  }

  if (window.location.pathname === '/board') {
    return <BoardPage />;
  }

  if (window.location.pathname === '/login') {
    return <LoginPage />;
  }

  if (window.location.pathname === '/signup') {
    return <SignupPage />;
  }

  if (window.location.pathname === '/reset-password') {
    return <ResetPasswordPage />;
  }

  return (
    <PageShell>
      <HeroSection />
      <CompanyIntroSection />
      <BookArchiveSection />
      <AudioBriefingSection />
      <IPEngineSection />
      <CollaborationSection />
      <RepresentativeSection />
      <MembershipPreviewSection />
      <ContactSection />
      <FloatingChatWidget />
    </PageShell>
  );
}

export default App;

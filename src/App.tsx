import { PageShell } from './components/layout/PageShell';
import { AlleyPatentStrategyPage } from './components/pages/AlleyPatentStrategyPage';
import { BoardPage } from './components/pages/BoardPage';
import { BoardPostPage } from './components/pages/BoardPostPage';
import { BoardWritePage } from './components/pages/BoardWritePage';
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
  const path = window.location.pathname;
  if (path === '/strategic-ip-lab' || path === '/strategic-ip-lab/') return <StrategicIpLabPage />;
  if (path === '/cases/gold-ip-commercialization') return <GoldIpCommercializationPage />;
  if (path === '/premium/platform-demo' || path === '/premium/ip-strategy-platform') return <PlatformDemoPreviewPage />;
  if (path === '/premium/specification-platform-concept') return <><InternalPlatformLinkNormalizer /><SpecificationPlatformConceptPage /></>;
  if (path === '/premium/ip-portfolio') return <PremiumPatentPortfolioPage />;
  if (path === '/premium/alley-patent-strategy') return <><InternalPlatformLinkNormalizer /><AlleyPatentStrategyPage /></>;
  if (path === '/premium/audiobook') return <PremiumAudiobookPage />;
  if (path === '/membership/checkout') return <MembershipCheckoutPage />;
  if (path === '/board/new' || /^\/board\/[^/]+\/edit\/?$/.test(path)) return <BoardWritePage />;
  if (/^\/board\/[^/]+\/?$/.test(path)) return <BoardPostPage />;
  if (path === '/board' || path === '/board/') return <BoardPage />;
  if (path === '/login') return <LoginPage />;
  if (path === '/signup') return <SignupPage />;
  if (path === '/reset-password') return <ResetPasswordPage />;

  return (
    <PageShell>
      <HeroSection /><CompanyIntroSection /><BookArchiveSection /><AudioBriefingSection />
      <IPEngineSection /><CollaborationSection /><RepresentativeSection />
      <MembershipPreviewSection /><ContactSection /><FloatingChatWidget />
    </PageShell>
  );
}

export default App;

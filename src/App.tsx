import { PageShell } from './components/layout/PageShell';
import { AudioBriefingSection } from './components/sections/AudioBriefingSection';
import { BookArchiveSection } from './components/sections/BookArchiveSection';
import { CollaborationSection } from './components/sections/CollaborationSection';
import { CompanyIntroSection } from './components/sections/CompanyIntroSection';
import { ContactSection } from './components/sections/ContactSection';
import { HeroSection } from './components/sections/HeroSection';
import { IPRoadmapSection } from './components/sections/IPRoadmapSection';
import { MembershipPreviewSection } from './components/sections/MembershipPreviewSection';
import { PatentBooksSection } from './components/sections/PatentBooksSection';
import { PatentsSection } from './components/sections/PatentsSection';
import { RepresentativeSection } from './components/sections/RepresentativeSection';
import { FloatingChatWidget } from './components/widgets/FloatingChatWidget';

function App() {
  return (
    <PageShell>
      <HeroSection />
      <CompanyIntroSection />
      <IPRoadmapSection />
      <PatentBooksSection />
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

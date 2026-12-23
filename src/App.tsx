import { useCallback, useEffect, useState } from 'react';
import { useDeviceTier } from './hooks/useDeviceTier';
import { useScrollProgress } from './hooks/useScrollProgress';
import { scrollStore, smoothScrollTo } from './lib/scrollStore';
import { Navbar } from './components/Navbar';
import { ScrollIndicators } from './components/ScrollIndicators';
import { CreditsModal } from './components/CreditsModal';
import { HeroSection } from './sections/HeroSection';
import { ClientTrustSection } from './sections/ClientTrustSection';
import { ServicesSection } from './sections/ServicesSection';
import { WorkSection } from './sections/WorkSection';
import { WhyEditableSection } from './sections/WhyEditableSection';
import { ProcessSection } from './sections/ProcessSection';
import { TechCraftSection } from './sections/TechCraftSection';
import { TeamInternshipSection } from './sections/TeamInternshipSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';

export default function App() {
  // Light canvas by default, toggleable to Pro Dark in memory (no localStorage)
  const [isDark, setIsDark] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState('');

  const device = useDeviceTier();
  const scroll = useScrollProgress(device.reducedMotion);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    scrollStore.isDark = isDark;

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#000000' : '#FFFFFF');
    }
  }, [isDark]);

  const jumpToEnquiry = useCallback((serviceLabel: string) => {
    setPrefilledService(serviceLabel);
    smoothScrollTo('#contact');
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] selection:bg-[#0071E3] selection:text-white">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        activeSection={scroll.activeSection}
        onStartProject={() => jumpToEnquiry('Website Development')}
      />

      <ScrollIndicators progress={scroll.progress} />

      <main id="main-content" className="relative">
        <HeroSection
          reducedMotion={device.reducedMotion}
          onStartProject={() => jumpToEnquiry('Website Development')}
        />
        <ClientTrustSection
          reducedMotion={device.reducedMotion}
          onEnquire={() => jumpToEnquiry('Website Development')}
        />
        <ServicesSection onSelectService={jumpToEnquiry} />
        <WorkSection
          reducedMotion={device.reducedMotion}
          isMobile={device.isMobile}
        />
        <WhyEditableSection />
        <ProcessSection
          reducedMotion={device.reducedMotion}
          isMobile={device.isMobile}
        />
        <TechCraftSection />
        <TeamInternshipSection
          onApplyInternship={() =>
            jumpToEnquiry('UI/UX Design Internship Programme')
          }
        />
        <ContactSection prefilledService={prefilledService} />
        <FooterSection onOpenCredits={() => setCreditsOpen(true)} />
      </main>

      <CreditsModal open={creditsOpen} onClose={() => setCreditsOpen(false)} />
    </div>
  );
}

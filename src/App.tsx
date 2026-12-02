import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { HowItWorks } from './components/sections/HowItWorks';
import { InteractiveDemoSection } from './components/sections/InteractiveDemoSection';
import { Pricing } from './components/sections/Pricing';
import { Testimonials } from './components/sections/Testimonials';
import { FAQ } from './components/sections/FAQ';
import { CTA } from './components/sections/CTA';
import { RightsModal } from './components/sections/RightsModal';
import { ClipResultModal } from './components/sections/ClipResultModal';
import { AuthModal } from './components/sections/AuthModal';
import { DashboardSection } from './components/sections/DashboardSection';
import { VideoInputMode } from './types';
import { useAuth } from './context/AuthContext';
import { createVideoProject } from './services/projectsService';

export function App() {
  const { user } = useAuth();
  const [isRightsModalOpen, setIsRightsModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [selectedPlanForAuth, setSelectedPlanForAuth] = useState<string | null>(null);
  const [dashboardRefreshTrigger, setDashboardRefreshTrigger] = useState(0);
  const [clipResultData, setClipResultData] = useState<{
    type: VideoInputMode;
    value: string;
  } | null>(null);

  const handleAnalyze = async (payload: { type: VideoInputMode; value: string }) => {
    if (user?.id) {
      try {
        const title =
          payload.type === 'upload'
            ? payload.value
            : payload.value.replace(/^https?:\/\/(www\.)?/, '').slice(0, 60);
        await createVideoProject({
          userId: user.id,
          title: title || 'Untitled Video Project',
          sourceType: payload.type,
          sourceUrl: payload.value,
        });
        setDashboardRefreshTrigger((prev) => prev + 1);
      } catch {
        // Error is handled in dashboard if needed; still show preview modal
      }
    }
    setClipResultData(payload);
  };

  const handleSelectPlan = (planName: string) => {
    setSelectedPlanForAuth(planName);
    setIsAuthModalOpen(true);
  };

  const handleOpenAuth = () => {
    setSelectedPlanForAuth(null);
    setIsAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#08090E] text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Sticky Navigation Bar */}
      <Navbar
        onOpenAuthModal={handleOpenAuth}
        onOpenRightsModal={() => setIsRightsModalOpen(true)}
      />

      <main className="flex-1 w-full overflow-x-hidden">
        {/* Hero Section with Video URL Input & Phone Mockup */}
        <Hero
          onAnalyze={handleAnalyze}
          onOpenRightsModal={() => setIsRightsModalOpen(true)}
        />

        {/* Protected User Dashboard (only rendered when authenticated) */}
        <DashboardSection refreshTrigger={dashboardRefreshTrigger} />

        {/* Features Section */}
        <Features />

        {/* How It Works Section */}
        <HowItWorks />

        {/* Interactive Feature Playground Section */}
        <InteractiveDemoSection />

        {/* Pricing Section (Sample Placeholders) */}
        <Pricing onSelectPlan={handleSelectPlan} />

        {/* Testimonials & Social Proof */}
        <Testimonials />

        {/* Frequently Asked Questions */}
        <FAQ onOpenRightsModal={() => setIsRightsModalOpen(true)} />

        {/* Final Conversion Call To Action */}
        <CTA onGetStarted={handleOpenAuth} />
      </main>

      {/* Comprehensive Footer */}
      <Footer onOpenRightsModal={() => setIsRightsModalOpen(true)} />

      {/* Modals */}
      <RightsModal
        isOpen={isRightsModalOpen}
        onClose={() => setIsRightsModalOpen(false)}
      />

      <ClipResultModal
        isOpen={!!clipResultData}
        onClose={() => setClipResultData(null)}
        inputData={clipResultData}
        onSelectPlan={handleSelectPlan}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => {
          setIsAuthModalOpen(false);
          setSelectedPlanForAuth(null);
        }}
        selectedPlan={selectedPlanForAuth}
      />
    </div>
  );
}

export default App;

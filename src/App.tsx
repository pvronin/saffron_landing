import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { type SaffronGrade } from './data/saffron';
import {
  buildStoredRequest,
  readStoredRequests,
  STORAGE_KEY,
  type SampleRequestPayload,
  type StoredSampleRequest,
} from './utils/saffronMath';
import { EditorialCursor } from './components/EditorialCursor';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { KineticMarquee } from './components/KineticMarquee';
import { HarvestJourneySection } from './components/HarvestJourneySection';
import { GradeLabSection } from './components/GradeLabSection';
import { InfusionRitualSection } from './components/InfusionRitualSection';
import { AtelierFooter } from './components/AtelierFooter';
import { SampleRequestModal } from './components/SampleRequestModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const scrollVelocityRef = useRef<number>(0);
  const lenisRef = useRef<Lenis | null>(null);

  const [selectedGradeId, setSelectedGradeId] = useState<SaffronGrade['id']>('super-negin');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalGradeId, setModalGradeId] = useState<SaffronGrade['id']>('super-negin');
  const [requests, setRequests] = useState<StoredSampleRequest[]>(() => {
    try {
      return readStoredRequests(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { velocity: number }) => {
      scrollVelocityRef.current = e.velocity;
      ScrollTrigger.update();
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scrolling when modal dialog is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (modalOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [modalOpen]);

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenRequestModal = (gradeOverride?: SaffronGrade['id']) => {
    setModalGradeId(gradeOverride ?? selectedGradeId);
    setModalOpen(true);
  };

  const handleSubmitRequest = (payload: SampleRequestPayload) => {
    const entry = buildStoredRequest(payload, new Date().toISOString(), requests.length + 1);
    const updated = [entry, ...requests];
    setRequests(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0c0708] text-[#f4ece2]">
      <EditorialCursor />

      <TopBar
        onOpenRequestModal={() => handleOpenRequestModal()}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        <HeroSection
          scrollVelocityRef={scrollVelocityRef}
          onExploreHarvest={() => handleNavigateSection('harvest-story')}
          onOpenRequestModal={() => handleOpenRequestModal()}
        />

        <KineticMarquee scrollVelocityRef={scrollVelocityRef} />

        <HarvestJourneySection />

        <GradeLabSection
          selectedGradeId={selectedGradeId}
          onSelectGrade={setSelectedGradeId}
          onRequestGradeSample={(id) => handleOpenRequestModal(id)}
        />

        <InfusionRitualSection />
      </main>

      <AtelierFooter
        savedRequestsCount={requests.length}
        onOpenRequestModal={() => handleOpenRequestModal()}
        onNavigateSection={handleNavigateSection}
      />

      <SampleRequestModal
        isOpen={modalOpen}
        initialGradeId={modalGradeId}
        existingRequests={requests}
        onClose={() => setModalOpen(false)}
        onSubmitRequest={handleSubmitRequest}
      />
    </div>
  );
}

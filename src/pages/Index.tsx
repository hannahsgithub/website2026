import { useRef, useEffect, useState } from "react";
import { Flower, Paperclip, Star, Sun } from "lucide-react";
import QuickNav from "@/components/portfolio/QuickNav";
import HeroSection from "@/components/portfolio/HeroSection";
import ResumeSection from "@/components/portfolio/ResumeSection";
import WhiteboardCanvas from "@/components/portfolio/WhiteboardCanvas";
import PhotoGallery from "@/components/portfolio/PhotoGallery";
import ExperiencesSection from "@/components/portfolio/ExperienceSection";
import EasterEgg from "@/components/portfolio/EasterEgg";

const Divider = ({ icon: Icon }: { icon: typeof Paperclip }) => (
  <div className="w-px bg-border/50 mx-4 relative">
    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 text-muted-foreground">
      <Icon size={16} strokeWidth={1.5} />
    </div>
  </div>
);

const Index = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Handle horizontal scroll with mouse wheel and track progress
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "CANVAS") return;

      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        container.scrollLeft += e.deltaY;
      }
    };

    const handleScroll = () => {
      const maxScroll = container.scrollWidth - container.clientWidth;
      const progress = maxScroll > 0 ? (container.scrollLeft / maxScroll) * 100 : 0;
      setScrollProgress(progress);
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("scroll", handleScroll);
    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section && scrollContainerRef.current) {
      const containerRect = scrollContainerRef.current.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();
      const scrollLeft = scrollContainerRef.current.scrollLeft + sectionRect.left - containerRect.left - 140;

      scrollContainerRef.current.scrollTo({
        left: scrollLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Quick Nav - quiet paper notes over the desk */}
      <QuickNav onNavigate={scrollToSection} />

      {/* Main scrolling canvas */}
      <div
        ref={scrollContainerRef}
        className="horizontal-scroll h-screen"
      >
        <div className="flex h-full min-w-max pt-20 pl-4 paper-texture">
          <div className="flex items-stretch relative">
            <HeroSection />

            <ExperiencesSection />

            <Divider icon={Paperclip} />

            <ResumeSection />

            <Divider icon={Star} />

            <WhiteboardCanvas />

            <Divider icon={Flower} />

            <PhotoGallery />

            <Divider icon={Sun} />

            <EasterEgg />
          </div>
        </div>
      </div>

      {/* Scroll progress note */}
      <div className="fixed bottom-4 z-40 w-60">
        <div className="bg-card p-2 sticky-note max-w-xs">
          <p className="font-sketch text-center text-sm text-muted-foreground">
            {scrollProgress < 5
              ? "scroll sideways"
              : scrollProgress > 95
                ? "end of the page"
                : `${Math.round(scrollProgress)}% explored`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
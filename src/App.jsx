import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import Hero3D from './components/Hero3D';
import TechGrid from './components/TechGrid';
import CorePhilosophy from './components/CorePhilosophy';
import CodingProfiles from './components/CodingProfiles';
import ProjectArchive from './components/ProjectArchive';
import TerminalFooter from './components/TerminalFooter';

function App() {
  const heroTextRef = useRef(null);
  const heroWindowRef = useRef(null);
  const scrollIndRef = useRef(null);

  // Initialize smooth scrolling & GSAP Intro Animations
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Initial Load Animations
    const tl = gsap.timeline();
    tl.fromTo(heroTextRef.current, 
      { opacity: 0, y: 50, scale: 0.9 }, 
      { opacity: 1, y: 0, scale: 1, duration: 1.5, ease: "power4.out", delay: 0.5 }
    )
    .fromTo(heroWindowRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "back.out(1.7)" },
      "-=0.8"
    )
    .fromTo(scrollIndRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: "power2.inOut" },
      "-=0.2"
    );

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-base-black text-white selection:bg-ruby selection:text-white overflow-x-hidden w-full">
      {/* Global scanline overlay */}
      <div className="scanlines"></div>

      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden border-b border-white/5 bg-gradient-to-b from-surface-1 to-base-black">
        <Hero3D />
        
        <div className="relative z-10 flex flex-col items-center pointer-events-none mt-12 w-full px-3">
          <div ref={heroTextRef} className="text-center mb-8 px-3 max-w-4xl w-full">
            <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-8xl font-bold font-mono tracking-tight mb-4 text-ruby drop-shadow-[0_0_25px_rgba(217,4,43,0.5)] uppercase break-words leading-tight">
              Thanush_Sekar
            </h1>
            <p className="text-white font-mono text-sm xs:text-base sm:text-xl md:text-3xl tracking-widest mb-6 border-y border-ruby/40 py-2 inline-block shadow-[0_0_15px_rgba(217,4,43,0.1)_inset]">
              SOFTWARE DEVELOPER
            </p>
            <p className="text-gray-300 font-sans text-sm max-w-3xl mx-auto leading-relaxed hidden sm:block italic border-l-4 border-ruby pl-4 font-light text-left">
              "First, solve the problem. Then, write the code." 
              <br/>
              Specializing in highly scalable architectures, algorithm optimization, and creating visually immersive, performant digital experiences.
            </p>
          </div>

          <div ref={heroWindowRef} className="glass p-1 rounded-xl pointer-events-auto group relative w-[calc(100%-1.5rem)] xs:w-auto max-w-[95vw]">
            {/* Interactive window glow */}
            <div className="absolute inset-0 bg-ruby opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-700 rounded-xl"></div>
            
            <div className="bg-surface-2 rounded-lg overflow-hidden border border-white/10 relative z-10 w-full xs:w-[320px] sm:w-[450px] h-[60px] flex items-center px-3 sm:px-4 justify-between shadow-[0_0_20px_rgba(0,0,0,0.9)]">
              <div className="flex gap-1.5 shrink-0">
                <div className="w-3 h-3 rounded-full bg-red-600 border border-red-800"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-600 border border-yellow-800"></div>
                <div className="w-3 h-3 rounded-full bg-green-600 border border-green-800"></div>
              </div>
              <div className="font-mono text-xs sm:text-sm text-gray-300 truncate px-3 sm:px-6 flex-1 text-center">
                ssh root@thanush.local
              </div>
              <div className="w-4 h-4 rounded-full border border-ruby flex items-center justify-center shadow-[0_0_8px_var(--color-ruby)] shrink-0">
                <div className="w-2 h-2 bg-light-rose rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div ref={scrollIndRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <span className="text-[10px] font-mono text-light-rose tracking-[0.3em] uppercase opacity-80">
            Initiate Sequence
          </span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-ruby to-transparent overflow-hidden relative">
            <div className="w-full h-full bg-white absolute top-[-100%] animate-[scan_2s_ease-in-out_infinite]"></div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="relative z-10 bg-base-black">
        <TechGrid />
        <CorePhilosophy />
        <CodingProfiles />
        <ProjectArchive />
      </main>

      <TerminalFooter />
    </div>
  );
}

export default App;

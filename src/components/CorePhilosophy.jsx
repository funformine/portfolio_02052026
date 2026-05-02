import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaTerminal, FaBrain, FaRocket } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

export default function CorePhilosophy() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray('.phil-item');

      gsap.fromTo(elements,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative z-10 py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 max-w-6xl mx-auto">
      <div className="mb-16 phil-item">
        <h2 className="text-4xl md:text-6xl font-mono font-bold text-ruby mb-6 uppercase tracking-wider drop-shadow-[0_0_10px_rgba(217,4,43,0.5)]">
          <span className="text-white mr-4">02.</span> Directive Override
        </h2>
        <div className="h-px w-full bg-gradient-to-r from-ruby via-blood-red to-transparent mb-8"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="phil-item space-y-6">
          <h3 className="text-2xl font-mono font-bold text-white mb-4">What Drives The Machine</h3>
          <p className="text-gray-300 font-sans leading-relaxed text-lg">
            My interest in software development stems from an obsession with solving complex logic puzzles and building systems from the ground up. I view code not just as a tool, but as a medium for pure creation.
          </p>
          <p className="text-gray-300 font-sans leading-relaxed text-lg">
            As a freelance developer, the thrill lies in the autonomy—taking a concept, architecting the database, designing the interface, and deploying a living, breathing application. It’s about taking total ownership of the product lifecycle.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="phil-item glass p-6 rounded-lg border-l-4 border-l-ruby relative overflow-hidden group">
            <div className="absolute inset-0 bg-ruby/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-start gap-4 relative z-10">
              <FaTerminal size={24} className="text-light-rose mt-1" />
              <div>
                <h4 className="font-mono text-white text-lg font-bold mb-2">Technical Autonomy</h4>
                <p className="text-sm text-gray-400 font-sans">Mastery across the full stack. The ability to seamlessly pivot between backend database optimization and intricate frontend GSAP animations.</p>
              </div>
            </div>
          </div>

          <div className="phil-item glass p-6 rounded-lg border-l-4 border-l-ruby relative overflow-hidden group">
            <div className="absolute inset-0 bg-ruby/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-start gap-4 relative z-10">
              <FaBrain size={24} className="text-light-rose mt-1" />
              <div>
                <h4 className="font-mono text-white text-lg font-bold mb-2">Algorithmic Mindset</h4>
                <p className="text-sm text-gray-400 font-sans">A relentless drive for efficiency. Every line of code is evaluated for Big O complexity, ensuring the system never buckles under pressure.</p>
              </div>
            </div>
          </div>

          <div className="phil-item glass p-6 rounded-lg border-l-4 border-l-ruby relative overflow-hidden group">
            <div className="absolute inset-0 bg-ruby/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-start gap-4 relative z-10">
              <FaRocket size={24} className="text-light-rose mt-1" />
              <div>
                <h4 className="font-mono text-white text-lg font-bold mb-2">Freelance Integrity</h4>
                <p className="text-sm text-gray-400 font-sans">Clear communication, strict adherence to deadlines, and delivering products that exceed technical specifications. The client brings the vision; I execute the architecture.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

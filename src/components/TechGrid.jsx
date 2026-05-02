import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  SiFlutter, SiTailwindcss, SiExpress, SiSpringboot, 
  SiFlask, SiSupabase, SiMysql, SiPostman 
} from 'react-icons/si';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaAngular, 
  FaNodeJs, FaJava, FaPython, FaFigma 
} from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const technologies = [
  { name: 'HTML5', icon: FaHtml5, color: '#E34F26', desc: 'Semantic Structure' },
  { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6', desc: 'Advanced Styling' },
  { name: 'JavaScript', icon: FaJs, color: '#F7DF1E', desc: 'Core Logic' },
  { name: 'React', icon: FaReact, color: '#61DAFB', desc: 'UI Architecture' },
  { name: 'Angular', icon: FaAngular, color: '#DD0031', desc: 'Enterprise SPA' },
  { name: 'Flutter', icon: SiFlutter, color: '#02569B', desc: 'Cross-platform Mobile' },
  { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4', desc: 'Utility-first CSS' },
  { name: 'Node.js', icon: FaNodeJs, color: '#339933', desc: 'Runtime Environment' },
  { name: 'Express', icon: SiExpress, color: '#FFFFFF', desc: 'Backend Framework' },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F', desc: 'Java Microservices' },
  { name: 'Java', icon: FaJava, color: '#007396', desc: 'Object-Oriented Core' },
  { name: 'Python', icon: FaPython, color: '#3776AB', desc: 'Scripting & Data' },
  { name: 'Flask', icon: SiFlask, color: '#FFFFFF', desc: 'Micro Web Framework' },
  { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E', desc: 'Open Source Firebase' },
  { name: 'MySQL', icon: SiMysql, color: '#4479A1', desc: 'Relational Database' },
  { name: 'Figma', icon: FaFigma, color: '#F24E1E', desc: 'UI/UX Prototyping' },
  { name: 'Postman', icon: SiPostman, color: '#FF6C37', desc: 'API Development' },
];

export default function TechGrid() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current, 
        { opacity: 0, y: 50 },
        {
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          }
        }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative z-10 py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-4xl md:text-6xl font-mono font-bold text-white mb-6 uppercase tracking-wider">
          <span className="text-ruby mr-4">01.</span> Operational_Arsenal
        </h2>
        <div className="h-px w-full bg-gradient-to-r from-ruby via-blood-red to-transparent mb-8"></div>
        <p className="text-gray-400 max-w-3xl text-lg font-sans leading-relaxed">
          A comprehensive suite of technologies forged for high-performance, scalable applications. From low-level memory management to highly responsive graphical user interfaces, this stack ensures maximum operational efficiency and security.
        </p>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {technologies.map((tech, index) => {
          const Icon = tech.icon;
          return (
            <div
              key={tech.name}
              ref={el => cardsRef.current[index] = el}
              className="glass flex flex-col items-start justify-center p-3 sm:p-4 md:p-6 rounded-xl cursor-pointer transition-all duration-500 group overflow-hidden relative"
            >
              {/* Hover background glow */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                style={{ backgroundColor: tech.color }}
              ></div>

              <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4 relative z-10">
                <Icon size={24} style={{ color: tech.color }} className="drop-shadow-[0_0_8px_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform duration-300 shrink-0" />
                <span className="font-mono text-sm sm:text-base md:text-lg font-bold text-gray-200 group-hover:text-white transition-colors leading-tight">
                  {tech.name}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-500 font-sans relative z-10 group-hover:text-gray-300 transition-colors">
                {tech.desc}
              </p>
              
              {/* Bottom decorative line */}
              <div 
                className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: tech.color }}
              ></div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

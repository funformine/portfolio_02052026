import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ExternalLink, ShieldAlert, Cpu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 'PRJ-2026-CDL',
    title: 'CascadeLog',
    desc: 'A competitive CSS coding platform — similar to CSS Battle — where developers duel head-to-head to recreate pixel-perfect UI targets using the least amount of code possible.',
    details: 'CascadeLog is a full-stack competitive coding arena. Players are presented with a target UI rendered from a reference image, then race to replicate it in pure HTML & CSS. The platform tracks code length, visual accuracy (pixel diff score), and completion time to produce a live global leaderboard.\n\nThe React.js frontend features a real-time split-view editor with live preview rendering, a color picker utility, and an animated diff overlay for pixel-level comparison. The Node.js + Express backend handles session management, code submission evaluation, and leaderboard calculations. Supabase powers the real-time database for live rank updates across all connected players.',
    tags: ['React.js', 'HTML', 'CSS', 'Node.js', 'Express.js', 'Supabase'],
    liveUrl: 'https://cascadelog-frontend-02052026.onrender.com',
    sourceUrl: 'https://github.com/cascadelogweb/Cascadelog_frontend_02052026'
  },
  {
    id: 'PRJ-2025-SIRP',
    title: 'Social Issue Reporting Platform',
    desc: 'A comprehensive platform allowing citizens to report and track local social issues. Designed for civic engagement and rapid resolution.',
    details: 'Engineered using Spring Boot for robust backend operations, exposing structured RESTful APIs. The frontend is driven by React.js and modern web technologies. Persistent data storage is handled by MySQL, ensuring scalable data management for large volumes of civic reports.',
    tags: ['Spring Boot', 'React.js', 'REST API', 'MySQL', 'JavaScript']
  },
  {
    id: 'PRJ-2024-GRBS',
    title: 'Guest Room Booking System',
    desc: 'A full-stack web application designed to streamline the reservation process for guest accommodations with an intuitive user interface.',
    details: 'Constructed an interactive frontend using React.js and dynamic CSS/JavaScript. The backend architecture utilizes Node.js and Express.js for fast API routing, connected to a relational MySQL database to securely handle bookings, real-time availability tracking, and user session data.',
    tags: ['React.js', 'Express.js', 'MySQL', 'Node.js', 'JavaScript']
  },
  {
    id: 'PRJ-2024-ECP',
    title: 'E-Commerce Platform',
    desc: 'A dynamic, secure e-commerce application supporting complex product catalogs, user authentication, and shopping cart functionality.',
    details: 'Backend logic is powered by Python and the Flask framework, seamlessly integrating with Supabase for robust, cloud-native SQL database management (utilizing PL/SQL where necessary). The reactive frontend interface is built with React.js for high-performance user interactions and state management.',
    tags: ['Python', 'Flask', 'React.js', 'Supabase', 'SQL']
  }
];

const ProjectCard = ({ project, onClick }) => {
  return (
    <div className="project-card glass rounded-xl p-8 mb-12 relative overflow-hidden group">
      {/* Accent decorations */}
      <div className="absolute top-0 left-0 w-2 h-full bg-ruby opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-[0_0_15px_var(--color-ruby)]"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-ruby/10 to-transparent pointer-events-none rounded-bl-full"></div>
      
      <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative z-10">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-ruby font-mono text-sm border border-ruby/30 px-2 py-0.5 rounded bg-ruby/10">
              {project.id}
            </span>
            <ShieldAlert size={16} className="text-gray-500" />
          </div>
          
          <h3 className="text-3xl md:text-4xl font-mono font-bold text-white mb-4 group-hover:text-ruby transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-gray-300 font-sans mb-6 text-lg leading-relaxed font-light">
            {project.desc}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6 md:mb-0">
            {project.tags.map(tag => (
              <span key={tag} className="text-xs font-mono px-3 py-1.5 bg-black/50 border border-white/10 rounded-sm text-gray-400 hover:border-ruby/50 hover:text-white transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div className="w-full md:w-auto flex md:flex-col justify-end gap-4 h-full">
          <button 
            onClick={() => onClick(project)}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-ruby/10 border border-ruby text-ruby font-mono hover:bg-ruby hover:text-white transition-all duration-300 rounded shadow-[0_0_10px_rgba(217,4,43,0.2)] hover:shadow-[0_0_20px_rgba(217,4,43,0.6)]"
          >
            <Cpu size={18} />
            <span>INITIALIZE</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProjectArchive() {
  const [activeProject, setActiveProject] = useState(null);
  const containerRef = useRef(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [activeProject]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.project-card');
      
      cards.forEach((card) => {
        gsap.fromTo(card,
          { 
            opacity: 0, 
            y: 100,
            scale: 0.95
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "bottom 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative z-10 py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 max-w-6xl mx-auto">
      <div className="mb-20">
        <h2 className="text-4xl md:text-6xl font-mono font-bold text-white mb-6 uppercase tracking-wider">
          <span className="text-ruby mr-4">04.</span> Classified_Archives
        </h2>
        <div className="h-px w-full bg-gradient-to-r from-ruby via-blood-red to-transparent mb-8"></div>
        <p className="text-gray-400 max-w-3xl text-lg font-sans leading-relaxed">
          Accessing historical deployment records. These architectures have been rigorously tested in hostile environments, proving their resilience and operational capacity.
        </p>
      </div>

      <div className="flex flex-col">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onClick={setActiveProject} />
        ))}
      </div>

      {/* Modal */}
      {activeProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
          data-lenis-prevent
        >
          <div 
            className="glass w-full max-w-6xl flex flex-col rounded-xl overflow-hidden border border-ruby/50 shadow-[0_0_50px_rgba(217,4,43,0.15)]"
            style={{ height: 'min(85vh, 700px)' }}
            onClick={e => e.stopPropagation()}
          >
            
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b border-ruby/20 bg-black/60 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-ruby to-transparent"></div>
              
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-ruby animate-pulse"></div>
                  <div className="w-3 h-3 rounded-full bg-gray-600"></div>
                </div>
                <span className="font-mono text-xl text-white">
                  TARGET: <span className="text-light-rose font-bold">{activeProject.title}</span>
                </span>
              </div>
              
              <button 
                onClick={() => setActiveProject(null)}
                className="text-gray-400 hover:text-ruby transition-colors p-2 hover:bg-ruby/10 rounded"
              >
                <X size={28} />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
              {/* Sidebar Info — scrollable, hidden scrollbar, scroll isolated */}
              <div 
                className="w-full md:w-1/3 bg-surface-1 border-r border-white/5 p-6 md:p-8 overflow-y-scroll scrollbar-hide flex-shrink-0"
                style={{ overscrollBehavior: 'contain' }}
                onWheel={e => e.stopPropagation()}
              >
                <h4 className="text-ruby font-mono text-sm mb-2 border-b border-ruby/20 pb-2">SYSTEM_DETAILS</h4>
                <div className="text-gray-300 font-sans leading-relaxed mb-8 font-light space-y-3">
                  {activeProject.details.split('\n\n').map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
                
                <h4 className="text-ruby font-mono text-sm mb-4 border-b border-ruby/20 pb-2">TECH_STACK</h4>
                <div className="flex flex-col gap-2 mb-8">
                  {activeProject.tags.map(tag => (
                    <div key={tag} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-ruby rounded-full"></div>
                      <span className="text-gray-400 font-mono text-sm">{tag}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-3">
                  {activeProject.liveUrl && (
                    <a 
                      href={activeProject.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full py-3 flex items-center justify-center gap-2 bg-ruby/20 hover:bg-ruby/40 border border-ruby/50 text-white transition-all font-mono rounded"
                    >
                      <ExternalLink size={16} />
                      LIVE_DEPLOYMENT
                    </a>
                  )}
                  {activeProject.sourceUrl && (
                    <a 
                      href={activeProject.sourceUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full py-3 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all font-mono rounded"
                    >
                      <ExternalLink size={16} />
                      VIEW_SOURCE
                    </a>
                  )}
                </div>
              </div>

              {/* Iframe Simulator */}
              <div className="w-full md:w-2/3 bg-surface-2 relative flex items-center justify-center overflow-hidden">
                {activeProject.liveUrl ? (
                  <iframe 
                    src={activeProject.liveUrl} 
                    className="w-full h-full border-none"
                    title={activeProject.title}
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,4,43,0.1)_0,transparent_50%)]"></div>
                    <div className="text-center relative z-10 p-8">
                      <ShieldAlert size={64} className="text-ruby/40 mx-auto mb-6 animate-pulse" />
                      <p className="font-mono text-ruby text-xl mb-4 border border-ruby/30 p-4 rounded bg-ruby/5 inline-block">
                        [ ESTABLISHING_SECURE_CONNECTION ]
                      </p>
                      <p className="text-gray-500 font-mono text-sm">
                        Simulating live environment deployment...<br/>
                        (Project documentation available in sidebar)
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
            
          </div>
        </div>
      )}
    </section>
  );
}

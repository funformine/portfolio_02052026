import { useState } from 'react';
import { FaGithub, FaLinkedin, FaDiscord, FaFilePdf, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function TerminalFooter() {
  const [showResume, setShowResume] = useState(false);

  return (
    <>
      <footer className="relative z-10 border-t border-ruby/20 bg-surface-1 font-mono text-sm py-12 md:py-16 px-4 sm:px-6 md:px-12 mt-16 md:mt-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Column 1: System Status */}
          <div className="text-gray-500">
            <p className="mb-4 text-ruby font-bold text-lg">root@thanush:~# ./status</p>
            <div className="space-y-2 bg-surface-2 p-6 border border-white/5 rounded-lg shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
              <p className="flex items-center gap-2"><div className="w-2 h-2 bg-ruby rounded-full animate-pulse"></div> &gt; SYSTEM_CORE: ONLINE</p>
              <p className="flex items-center gap-2"><div className="w-2 h-2 bg-ruby rounded-full animate-pulse"></div> &gt; NETWORK_UPLINK: STABLE</p>
              <p className="flex items-center gap-2"><div className="w-2 h-2 bg-ruby rounded-full animate-pulse"></div> &gt; DEFENSIVE_MEASURES: ACTIVE</p>
              <p className="flex items-center gap-2"><div className="w-2 h-2 bg-gray-600 rounded-full"></div> &gt; LAST_BREACH: NEVER</p>
            </div>
          </div>

          {/* Column 2: Identification Data */}
          <div>
            <h4 className="text-ruby mb-4 border-b border-ruby/20 pb-2 inline-block">IDENTIFICATION_DATA</h4>
            <div className="flex flex-col gap-4 text-gray-400">
              <div className="flex flex-col">
                <span className="text-xs text-gray-600 mb-1">OPERATIVE_NAME</span>
                <span className="text-white">Thanush Sekar</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-600 mb-1">BASE_COORDINATES</span>
                <span className="text-white">Salem, Tamil Nadu</span>
                <span className="text-white">India - 636106</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-600 mb-1">SECURE_COMM_CHANNEL</span>
                <a href="mailto:thanushssekar2004@gmail.com" className="text-white hover:text-ruby transition-colors">thanushssekar2004@gmail.com</a>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-600 mb-1">DIRECT_LINK</span>
                <a href="tel:+919500644621" className="text-white hover:text-ruby transition-colors">+91 95006 44621</a>
              </div>
            </div>
          </div>

          {/* Column 3: Links & Resume */}
          <div className="flex flex-col gap-8">
            <div>
              <h4 className="text-ruby mb-4 border-b border-ruby/20 pb-2 inline-block">COMMUNICATION_LINKS</h4>
              <div className="flex flex-col gap-4">
                <a href="#" className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
                  <div className="p-2 bg-surface-2 border border-white/10 rounded group-hover:border-ruby transition-colors">
                    <FaGithub size={20} className="group-hover:text-ruby" />
                  </div>
                  <span>github.com/ThanushSekar</span>
                </a>
                <a href="#" className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
                  <div className="p-2 bg-surface-2 border border-white/10 rounded group-hover:border-[#0077b5] transition-colors">
                    <FaLinkedin size={20} className="group-hover:text-[#0077b5]" />
                  </div>
                  <span>linkedin.com/in/thanush-sekar</span>
                </a>
                <a href="#" className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors group">
                  <div className="p-2 bg-surface-2 border border-white/10 rounded group-hover:border-[#5865F2] transition-colors">
                    <FaDiscord size={20} className="group-hover:text-[#5865F2]" />
                  </div>
                  <span>discord.gg/thanush</span>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-ruby mb-4 border-b border-ruby/20 pb-2 inline-block">PERSONNEL_FILE</h4>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => setShowResume(true)}
                  className="flex items-center gap-3 px-6 py-3 bg-ruby/10 border border-ruby text-ruby hover:bg-ruby hover:text-white transition-all rounded shadow-[0_0_10px_rgba(217,4,43,0.2)] hover:shadow-[0_0_20px_rgba(217,4,43,0.6)] w-full justify-center font-bold"
                >
                  <FaFilePdf size={18} />
                  <span>PREVIEW_IN_TERMINAL</span>
                </button>

                <a 
                  href="https://flowcv.com/resume/j4fk0mf79q" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-6 py-3 bg-transparent border border-gray-600 text-gray-400 hover:border-ruby hover:text-ruby transition-all rounded w-full justify-center font-bold"
                >
                  <FaExternalLinkAlt size={16} />
                  <span>OPEN_IN_NEW_WINDOW</span>
                </a>
              </div>
            </div>
          </div>
          
        </div>

        {/* Footer Copyright */}
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} - Thanush Sekar. All rights reserved. 
          </p>
          <p className="text-xs text-ruby/60 flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-ruby rounded-full animate-pulse"></div>
            UNAUTHORIZED ACCESS IS STRICTLY PROHIBITED
          </p>
        </div>
      </footer>

      {/* Resume Modal */}
      <AnimatePresence>
        {showResume && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass w-full max-w-5xl h-[90vh] flex flex-col rounded-xl border border-ruby/50 shadow-[0_0_40px_rgba(217,4,43,0.2)] overflow-hidden relative"
            >
              <div className="flex justify-between items-center p-4 border-b border-ruby/20 bg-pitch-black">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-ruby animate-pulse"></div>
                  <span className="font-mono text-white tracking-widest text-lg">PERSONNEL_FILE.PDF</span>
                </div>
                <button 
                  onClick={() => setShowResume(false)}
                  className="text-gray-400 hover:text-ruby transition-colors p-2 hover:bg-ruby/10 rounded"
                >
                  <FaTimes size={24} />
                </button>
              </div>
              
              <div className="flex-1 bg-white relative">
                {/* Embedded FlowCV Resume */}
                <iframe 
                  src="https://flowcv.com/resume/j4fk0mf79q" 
                  className="w-full h-full border-none"
                  title="Resume"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

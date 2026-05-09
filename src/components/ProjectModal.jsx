import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

function ProjectModal({ project, onClose }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (!project) return;
    
    document.body.style.overflow = "hidden";
    
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 md:p-12 pointer-events-auto">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#060b0e]/90 backdrop-blur-sm transition-opacity duration-400 animate-fade-in"
        onClick={onClose}
        style={{ animation: 'fadeIn 400ms ease-out forwards' }}
      ></div>

      {/* Modal Container */}
      <div 
        className="relative w-full max-w-5xl max-h-[90vh] bg-[#0a1115] border border-[#2eca8b]/30 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(46,202,139,0.1)] overflow-hidden flex flex-col transform transition-transform duration-400 animate-scale-in"
        style={{ animation: 'scaleIn 400ms cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
      >
        {/* Mac-style Window Header */}
        <div className="bg-[#060b0e] px-4 py-3 flex items-center justify-between border-b border-white/5 shrink-0 shadow-sm relative z-20">
          <div className="flex gap-2">
            <button onClick={onClose} className="w-3.5 h-3.5 rounded-full bg-[#FF003C] hover:opacity-80 transition-opacity flex items-center justify-center group cursor-pointer border border-black/20">
              <X size={10} className="text-[#660011] opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <div className="w-3.5 h-3.5 rounded-full bg-[#febc2e] border border-black/20"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-[#28c840] border border-black/20"></div>
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 text-white/50 font-['DM_Sans'] text-xs font-semibold tracking-wide">
            {project.name}
          </div>
          <div className="w-10"></div> {/* Spacer to balance flex-between */}
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-gradient-to-b from-[#0a1115] to-[#060b0e]">
          {/* Header Banner Area */}
          <div className="relative w-full h-64 md:h-80 lg:h-96 bg-[#060b0e] overflow-hidden border-b border-white/5">
            <div className="absolute inset-0 bg-gradient-to-t from-[#060b0e] via-transparent to-transparent z-10"></div>
            <img 
              src={project.img} 
              alt={project.name} 
              className="w-full h-full object-cover opacity-80"
              style={{ objectPosition: "center top" }}
            />
            <div className="absolute bottom-0 left-0 p-8 md:p-12 z-20 w-full flex flex-col items-start justify-end h-full">
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-2 font-['Syne'] tracking-tight drop-shadow-lg">
                {project.name}
              </h2>
              <p className="font-['JetBrains_Mono'] text-[#2eca8b] text-sm md:text-base tracking-widest uppercase bg-[#060b0e]/50 backdrop-blur px-3 py-1 rounded">
                // {project.tags[0]}
              </p>
            </div>
          </div>
          
          {/* Main Content Body */}
          <div className="p-8 md:p-12 lg:px-16 pb-24 text-white/80 font-['DM_Sans'] space-y-16 max-w-4xl mx-auto">
            
            {/* The Pitch */}
            <section>
              <p className="text-xl md:text-2xl font-light text-white leading-relaxed">
                {project.desc}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Problem Statement */}
              <section className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-[#2eca8b]/30 transition-colors">
                <h3 className="text-sm font-['JetBrains_Mono'] text-[#2eca8b] mb-4 uppercase tracking-widest">_problem_it_solves</h3>
                <p className="text-white/70 leading-relaxed text-sm md:text-base">
                  {project.problemSolved || "We needed a streamlined way to manage operations without relying on fragmented, legacy systems that slowed down user workflows and caused data silos."}
                </p>
              </section>

              {/* Why I Built This */}
              <section className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-[#2eca8b]/30 transition-colors">
                <h3 className="text-sm font-['JetBrains_Mono'] text-[#2eca8b] mb-4 uppercase tracking-widest">_why_i_built_this</h3>
                <p className="text-white/70 leading-relaxed text-sm md:text-base">
                  {project.whyBuilt || "Driven by a personal motivation to architect a scalable, full-stack application from scratch, focusing heavily on state management and building a highly interactive UI."}
                </p>
              </section>
            </div>

            {/* Challenges */}
            <section>
              <h3 className="text-2xl font-bold text-white mb-6 font-['Syne'] flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#FF003C]"></span> Challenges Faced
              </h3>
              <p className="text-white/70 leading-relaxed text-base md:text-lg">
                {project.challenges || "One of the most complex aspects was handling real-time data synchronization across multiple clients while ensuring the animations remained smooth at 60fps. I had to deeply optimize React re-renders and implement optimistic UI updates to achieve the desired tactile feel."}
              </p>
            </section>

            {/* Tech Stack */}
            <section>
              <h3 className="text-2xl font-bold text-white mb-6 font-['Syne'] flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#28c840]"></span> Tech Stack Architecture
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.tags.map((tag, j) => (
                  <span key={j} className="text-xs md:text-sm px-4 py-2 bg-[#2eca8b]/10 border border-[#2eca8b]/30 text-[#2eca8b] rounded-full uppercase font-['JetBrains_Mono'] font-bold tracking-wider hover:bg-[#2eca8b]/20 transition-colors cursor-default">
                    {tag}
                  </span>
                ))}
              </div>
            </section>

          </div>
        </div>

        {/* Fixed Footer Actions */}
        <div className="bg-[#060b0e] backdrop-blur-md px-6 py-5 border-t border-white/5 flex flex-col sm:flex-row justify-end items-center gap-4 shrink-0 z-20 absolute bottom-0 left-0 w-full">
          <a 
            href={project.code} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-transparent border border-white/20 text-white font-bold uppercase tracking-widest hover:border-white hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2 text-xs md:text-sm font-['JetBrains_Mono']"
          >
            <FaGithub size={16} /> Source Code
          </a>
          <a 
            href={project.live} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#2eca8b] text-[#060b0e] font-extrabold uppercase tracking-widest hover:bg-white transition-colors duration-300 flex items-center justify-center gap-2 text-xs md:text-sm font-['JetBrains_Mono'] shadow-[0_0_15px_rgba(46,202,139,0.3)]"
          >
            <ExternalLink size={16} /> Live Demo
          </a>
        </div>
      </div>

      <style>{`
        @keyframes scaleIn {
          from { 
            transform: scale(0.8) translateY(20px); 
            opacity: 0;
          }
          to { 
            transform: scale(1) translateY(0); 
            opacity: 1;
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>,
    document.body
  );
}

export default ProjectModal;

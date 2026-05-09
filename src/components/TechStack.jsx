import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaGithub } from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiGreensock } from "react-icons/si";
import { X, Server, Layout, Database } from "lucide-react";

const techSkills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500" />, level: 90, category: "Frontend" },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500" />, level: 85, category: "Frontend" },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400" />, level: 88, category: "Frontend" },
  { name: "React", icon: <FaReact className="text-cyan-400" />, level: 82, category: "Frontend" },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" />, level: 85, category: "Frontend" },
  { name: "GSAP", icon: <SiGreensock className="text-green-500" />, level: 70, category: "Frontend" },
  { name: "Node.js", icon: <FaNodeJs className="text-green-400" />, level: 75, category: "Backend" },
  { name: "Python", icon: <FaPython className="text-blue-400" />, level: 80, category: "Backend" },
  { name: "MongoDB", icon: <SiMongodb className="text-green-600" />, level: 75, category: "Database" },
  { name: "GitHub", icon: <FaGithub className="text-white" />, level: 85, category: "Backend" } // Treating as backend/tooling context here
];

function TechStack() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Frontend");
  
  const modalRef = useRef();
  const overlayRef = useRef();
  const barsRef = useRef([]);
  // Clear the refs array when component re-renders to avoid stale refs
  barsRef.current = [];

  const addToBarsRef = (el) => {
    if (el && !barsRef.current.includes(el)) {
      barsRef.current.push(el);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(modalRef.current, { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" });
    }
  }, [isModalOpen]);

  // Animate bars when the active tab changes or modal opens
  useEffect(() => {
    if (isModalOpen && barsRef.current.length > 0) {
      // Small timeout ensures the DOM has rendered the new tab's content
      setTimeout(() => {
        barsRef.current.forEach((bar, index) => {
          if (bar) {
            const targetWidth = bar.getAttribute("data-width");
            gsap.fromTo(bar, 
              { width: "0%" }, 
              { width: targetWidth, duration: 1, ease: "power3.out", delay: index * 0.1 }
            );
          }
        });
      }, 50);
    }
  }, [activeTab, isModalOpen]);

  const closeModal = () => {
    gsap.to(modalRef.current, { scale: 0.95, opacity: 0, duration: 0.3, ease: "power2.in" });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.3, onComplete: () => {
      setIsModalOpen(false);
      setActiveTab("Frontend");
    }});
  };

  const tabs = [
    { name: "Frontend", icon: <Layout size={16} /> },
    { name: "Backend", icon: <Server size={16} /> },
    { name: "Database", icon: <Database size={16} /> }
  ];

  const filteredSkills = techSkills.filter(skill => skill.category === activeTab);

  return (
    <section className="py-20 overflow-hidden relative border-y border-cyberGreen/10 bg-cyberBlack">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-cyberBlack to-transparent z-10"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-cyberBlack to-transparent z-10"></div>
      
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 px-6 max-w-7xl mx-auto z-20 relative">
        <h2 className="text-3xl md:text-4xl font-bold text-cyberText uppercase tracking-widest font-mono">
          <span className="text-cyberGreen mr-2">/</span>Tech_Stack
        </h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="mt-4 md:mt-0 px-6 py-2 rounded-full glass border border-cyberGreen text-cyberGreen font-medium hover:bg-cyberGreen/20 transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,255,156,0.3)] font-mono text-sm uppercase tracking-wider relative z-20"
        >
          [View_Details]
        </button>
      </div>
      
      <div className="flex w-full overflow-hidden mt-6">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...techSkills, ...techSkills].map((tech, i) => (
            <div key={i} className="glass mx-4 px-8 py-4 rounded-2xl flex items-center gap-4 justify-center min-w-[220px] transition duration-300 hover:shadow-[0_0_20px_rgba(0,255,156,0.2)] hover:border-cyberGreen/50 cursor-pointer bg-cyberPanel/30 border border-cyberGreen/10">
              <span className="text-3xl transition-all duration-300">{tech.icon}</span>
              <span className="text-xl font-bold text-cyberText font-mono">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div ref={overlayRef} className="absolute inset-0 bg-cyberBlack/80 backdrop-blur-md" onClick={closeModal}></div>
          <div ref={modalRef} className="relative w-full max-w-2xl glass bg-cyberPanel/95 p-6 md:p-8 rounded-3xl border border-cyberGreen/30 shadow-[0_0_40px_rgba(0,255,156,0.15)] flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-cyberText font-mono"><span className="text-cyberGreen">System</span>.Skills</h3>
              <button onClick={closeModal} className="p-2 rounded-full hover:bg-cyberGreen/20 text-cyberGreen transition-colors">
                <X size={24} />
              </button>
            </div>
            
            {/* Tabs */}
            <div className="flex gap-2 mb-8 bg-cyberBlack/50 p-1.5 rounded-2xl border border-cyberGreen/10">
              {tabs.map((tab) => (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-mono transition-all ${
                    activeTab === tab.name 
                    ? "bg-cyberGreen/20 text-cyberGreen shadow-[0_0_10px_rgba(0,255,156,0.2)] border border-cyberGreen/30" 
                    : "text-cyberText/60 hover:text-cyberText hover:bg-cyberPanel"
                  }`}
                >
                  {tab.icon} {tab.name}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              {filteredSkills.map((skill, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-sm font-mono text-cyberText">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{skill.icon}</span>
                      <span>{skill.name}</span>
                    </div>
                    <span className="text-cyberGreen">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-cyberBlack rounded-full overflow-hidden border border-cyberGreen/10 relative">
                    <div 
                      ref={addToBarsRef}
                      data-width={`${skill.level}%`}
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyberGreen/50 to-cyberGreen rounded-full shadow-[0_0_10px_rgba(0,255,156,0.8)]"
                      style={{ width: "0%" }} // Handled by GSAP
                    ></div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}
    </section>
  );
}

export default TechStack;

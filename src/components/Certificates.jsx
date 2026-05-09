import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Award, X, ExternalLink } from "lucide-react";

import devops from '../assets/devops.png';
import educathon from '../assets/educathon.png';
import genai from '../assets/genai.png';
import innovathon from '../assets/innovathon.png';
import pythonibm from '../assets/pythonibm.png';
import sih2026 from '../assets/sih2026.png';

const certificates = [
  { 
    name: "Smart India Hackathon", 
    platform: "SIH 2026", 
    date: "2026",
    image: sih2026
  },
  { 
    name: "Educathon Participation", 
    platform: "Hackathon", 
    date: "2024",
    image: educathon
  },
  { 
    name: "Innovathon", 
    platform: "Hackathon", 
    date: "2025",
    image: innovathon
  },
  { 
    name: "Python for Data Science", 
    platform: "IBM", 
    date: "2023",
    image: pythonibm
  },
  { 
    name: "Generative AI", 
    platform: "Course", 
    date: "2024",
    image: genai
  },
  { 
    name: "DevOps Foundations", 
    platform: "Course", 
    date: "2025",
    image: devops
  }
];

function Certificates() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const modalRef = useRef();
  const overlayRef = useRef();
  const imageModalRef = useRef();

  useGSAP(() => {
    if (isModalOpen && !selectedImage) {
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(modalRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" });
    }
  }, [isModalOpen]);

  useGSAP(() => {
    if (selectedImage && imageModalRef.current) {
      gsap.fromTo(imageModalRef.current, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.5)" });
    }
  }, [selectedImage]);

  const closeModal = () => {
    gsap.to(modalRef.current, { y: 50, opacity: 0, duration: 0.3, ease: "power2.in" });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.3, onComplete: () => setIsModalOpen(false) });
  };

  const closeImageModal = () => {
    gsap.to(imageModalRef.current, { scale: 0.8, opacity: 0, duration: 0.3, ease: "power2.in", onComplete: () => setSelectedImage(null) });
  };

  return (
    <section id="certificates" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-cyberText mb-4">Certifications</h2>
          <p className="text-lg text-cyberText/60 font-mono text-sm md:text-base">System knowledge upgrades & validations.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-2 rounded-full glass border border-cyberGreen text-cyberGreen font-medium hover:bg-cyberGreen/20 transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,255,156,0.3)] font-mono text-sm uppercase tracking-wider"
        >
          [View_Archive]
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.slice(0, 3).map((cert, i) => (
          <div key={i} onClick={() => { setIsModalOpen(true); setSelectedImage(cert.image); }} className="glass rounded-[2rem] overflow-hidden group hover:shadow-[0_0_30px_rgba(0,255,156,0.15)] hover:border-cyberGreen/50 transition-all duration-500 transform hover:-translate-y-2 bg-cyberPanel/30 flex flex-col cursor-pointer">
            
            {/* Image Section */}
            <div className="w-full h-48 overflow-hidden relative border-b border-cyberGreen/10">
              <div className="absolute inset-0 bg-cyberGreen/20 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500"></div>
              <img 
                src={cert.image} 
                alt={cert.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
              />
              <div className="absolute top-4 right-4 z-20 bg-cyberBlack/80 p-2 rounded-full border border-cyberGreen/30 text-cyberGreen opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                <ExternalLink size={16} />
              </div>
            </div>

            {/* Content Section */}
            <div className="p-6 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Award size={18} className="text-cyberGreen" />
                  <span className="text-cyberGreen font-mono text-xs uppercase tracking-widest">{cert.platform}</span>
                </div>
                <h3 className="text-xl font-bold text-cyberText mb-2 group-hover:text-cyberGreen transition-colors">{cert.name}</h3>
              </div>
              <div className="mt-4 pt-4 border-t border-cyberGreen/10">
                <span className="text-cyberText/50 font-mono text-sm">{cert.date}</span>
              </div>
            </div>

          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div ref={overlayRef} className="absolute inset-0 bg-cyberBlack/80 backdrop-blur-md" onClick={() => {
            if (selectedImage) closeImageModal();
            else closeModal();
          }}></div>
          
          <div ref={modalRef} className={`relative w-full max-w-4xl glass bg-cyberPanel/90 p-8 rounded-3xl border-cyberGreen/30 max-h-[85vh] overflow-y-auto custom-scrollbar transition-all duration-300 ${selectedImage ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}>
            <div className="flex justify-between items-center mb-8 sticky top-0 bg-cyberPanel/90 backdrop-blur-md pb-4 border-b border-cyberGreen/20 z-10">
              <h3 className="text-3xl font-bold text-cyberText">Verification Archive</h3>
              <button onClick={closeModal} className="p-2 rounded-full hover:bg-cyberGreen/20 text-cyberGreen transition-colors border border-transparent hover:border-cyberGreen/50">
                <X size={24} />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {certificates.map((cert, i) => (
                <div key={i} onClick={() => setSelectedImage(cert.image)} className="flex gap-4 p-4 border border-cyberGreen/10 rounded-2xl hover:border-cyberGreen/50 hover:bg-cyberGreen/5 transition-colors bg-cyberBlack/40 group cursor-pointer">
                  <div className="w-24 h-24 rounded-lg overflow-hidden border border-cyberGreen/20 flex-shrink-0">
                    <img src={cert.image} alt={cert.name} className="w-full h-full object-cover transition-all duration-300" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-bold text-cyberText group-hover:text-cyberGreen transition-colors">{cert.name}</h4>
                    <p className="text-sm font-mono text-cyberGreen mt-1">{cert.platform}</p>
                    <p className="text-xs font-mono text-cyberText/40 mt-2">{cert.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedImage && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8 pointer-events-none">
              <div ref={imageModalRef} className="relative w-[90%] md:w-[70%] max-h-[80vh] bg-cyberPanel/50 p-2 rounded-2xl border border-cyberGreen/30 backdrop-blur-sm shadow-[0_0_50px_rgba(0,255,156,0.2)] pointer-events-auto flex items-center justify-center">
                <button 
                  onClick={closeImageModal} 
                  className="absolute -top-4 -right-4 md:-top-5 md:-right-5 p-2 bg-cyberBlack rounded-full hover:bg-cyberGreen/20 text-cyberGreen transition-colors border border-cyberGreen z-10 shadow-[0_0_15px_rgba(0,255,156,0.3)] hover:shadow-[0_0_25px_rgba(0,255,156,0.6)]"
                >
                  <X size={24} />
                </button>
                <img 
                  src={selectedImage} 
                  alt="Certificate view" 
                  className="max-w-full max-h-[75vh] object-contain rounded-xl" 
                />
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default Certificates;

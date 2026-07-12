import { useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ExternalLink,
  Terminal,
  Folder,
  RotateCcw,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import parnacareImg from "../assets/project1.png";
import logiflowImg from "../assets/project_logiflow.png";
import rannagharImg from "../assets/project2.png";
import studentsphereImg from "../assets/project3.png";

import ProjectModal from "./ProjectModal";

gsap.registerPlugin(ScrollTrigger);

function Projects() {
  const containerRef = useRef(null);

  const [selectedProject, setSelectedProject] = useState(null);

  const data = [
    {
      name: "Parnacare",
      desc: "Smart Panchakarma Therapy Booking System. A holistic health platform with a modern interface.",
      img: parnacareImg,
      tags: ["React", "Tailwind", "Node.js"],
      live: "https://your-live-link.com",
      code: "https://github.com/Subha1818/parnacare",
      whyBuilt:
        "I noticed traditional wellness centers struggling with manual booking systems. I wanted to build a modern, scalable platform.",
      problemSolved:
        "Eliminates double-booking and centralizes patient history.",
      challenges:
        "Implementing real-time scheduling synchronization across users.",
    },

    {
      name: "LogiFlow",
      desc: "Smart Supply Chain Management System. Automate your logistics with ease.",
      img: logiflowImg,
      tags: ["React", "Express", "MongoDB"],
      live: "https://logiflow-gold.vercel.app",
      code: "https://github.com/Subha1818/LogiFlow",
      whyBuilt:
        "To simplify the complex process of supply chain management using modern technology and automation.",
      problemSolved:
        "Provides real-time tracking, route optimization, and automated inventory management, reducing delays and costs.",
      challenges:
        "Building a real-time tracking system with map integration and performance optimization.",
    },

    {
      name: "Smart Rannaghar",
      desc: "Smart kitchen & diet tracking platform.",
      img: rannagharImg,
      tags: ["React", "Express", "MongoDB"],
      live: "https://your-live-link.com",
      code: "https://github.com/Subha1818/SmartRannaghar",
      whyBuilt:
        "Wanted a smarter nutrition tracking system with beautiful UI.",
      problemSolved:
        "Simplifies food tracking using dynamic visualizations.",
      challenges:
        "Optimizing chart rendering performance in React.",
    },

    {
      name: "Student Sphere",
      desc:
        "Scholarship and student resource platform for students.",
      img: studentsphereImg,
      tags: ["HTML", "CSS", "JavaScript"],
      live: "https://subha1818.github.io/Student-Sphere/",
      code: "https://github.com/Subha1818/Student-Sphere",
      whyBuilt:
        "Educational resources are fragmented across many websites.",
      problemSolved:
        "Creates one centralized platform for students.",
      challenges:
        "Building structured searchable datasets from scattered sources.",
    },
  ];

  const [cardStates, setCardStates] = useState(
    data.map(() => ({
      status: "stacked",
    }))
  );

  // =========================
  // GSAP ANIMATION
  // =========================

  useGSAP(
    () => {
      const wrappers = gsap.utils.toArray(".project-card-wrapper");

      gsap.set(wrappers, {
        x: (i) => (i % 2 === 0 ? 1400 : -1400),
        y: 200,
        rotation: (i) => (i % 2 === 0 ? 20 : -20),
        opacity: 0,
      });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 70%",

        onEnter: () => {
          gsap.to(wrappers, {
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            duration: 1.4,
            stagger: 0.18,
            ease: "power4.out",
          });
        },
      });
    },
    { scope: containerRef }
  );

  // =========================
  // CARD ACTIONS
  // =========================

  const updateCardStatus = (index, status, e) => {
    if (e) e.stopPropagation();

    setCardStates((prev) => {
      const updated = [...prev];
      updated[index].status = status;
      return updated;
    });
  };

  const resetStack = () => {
    setCardStates(
      data.map(() => ({
        status: "stacked",
      }))
    );
  };

  // =========================
  // CARD STYLES
  // =========================

  const getCardStyles = (index, status) => {
    const baseOffsetX = index * 18;
    const baseOffsetY = index * 18;

    const baseRotation =
      index % 2 === 0 ? index * 2 : -index * 2;

    const zIndex = 50 - index;

    switch (status) {
      case "dismissed":
        return {
          transform: `translateY(-160%) rotate(${baseRotation * 2
            }deg) scale(0.8)`,

          opacity: 0,
          pointerEvents: "none",
          zIndex,
        };

      case "minimized":
        return {
          transform: `translateY(500px) scale(0.8)`,
          opacity: 0,
          pointerEvents: "none",
          zIndex: 1,
        };

      case "maximized":
        return {
          transform: `translate(-50%, -50%) scale(1)`,
          position: "fixed",
          top: "50%",
          left: "50%",
          width: "92vw",
          maxWidth: "1400px",
          height: "88vh",
          opacity: 1,
          zIndex: 999,
        };

      default:
        return {
          transform: `translate(${baseOffsetX}px, ${baseOffsetY}px) rotate(${baseRotation}deg)`,

          opacity: 1,
          zIndex,
        };
    }
  };

  const hasHiddenCards = cardStates.some(
    (c) =>
      c.status !== "stacked" &&
      c.status !== "maximized"
  );

  return (
    <section
      id="projects"
      ref={containerRef}
      className="py-28 w-full text-white relative overflow-hidden"
    >
      {/* HEADER */}

      <div className="max-w-7xl mx-auto px-6 mb-16 relative z-50">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-widest font-mono w-full justify-center md:justify-start flex">
            <span className="text-[#2eca8b] mr-2">/</span>PROJECTS
          </h2>

          {hasHiddenCards && (
            <button
              onClick={resetStack}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-[#2eca8b]/30 bg-[#2eca8b]/10 hover:bg-[#2eca8b] hover:text-black transition-all duration-300 text-[#2eca8b] font-bold whitespace-nowrap"
            >
              <RotateCcw size={16} />
              Restore Stack
            </button>
          )}
        </div>
      </div>

      {/* STACK AREA */}

      <div className="relative w-full h-[950px] overflow-visible">
        {data.map((p, index) => {
          const status = cardStates[index].status;

          const isMaximized =
            status === "maximized";

          return (
            <div
              key={index}
              className="project-card-wrapper absolute top-1/2 left-1/2 pointer-events-none"
              style={{
                transform: "translate(-50%, -50%)",
                zIndex: 50 - index,
              }}
            >
              <div
                className={`project-card relative pointer-events-auto bg-[#0a1115] border border-[#2eca8b]/30 rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.85)] transition-all duration-700 ease-out cursor-pointer group ${isMaximized
                  ? ""
                  : "w-[92vw] max-w-[820px] h-[620px]"
                  }`}
                style={getCardStyles(index, status)}
                onClick={() => {
                  setSelectedProject(p);
                }}
              >
                {/* MAC HEADER */}

                <div className="bg-[#060b0e] px-5 py-4 border-b border-white/5 flex items-center justify-between">
                  <div className="flex gap-2">
                    {/* CLOSE */}

                    <button
                      onClick={(e) =>
                        updateCardStatus(
                          index,
                          "dismissed",
                          e
                        )
                      }
                      className="w-3.5 h-3.5 rounded-full bg-[#ff5f57]"
                    />

                    {/* MINIMIZE */}

                    <button
                      onClick={(e) =>
                        updateCardStatus(
                          index,
                          "minimized",
                          e
                        )
                      }
                      className="w-3.5 h-3.5 rounded-full bg-[#febc2e]"
                    />

                    {/* MAXIMIZE */}

                    <button
                      onClick={(e) =>
                        updateCardStatus(
                          index,
                          isMaximized
                            ? "stacked"
                            : "maximized",
                          e
                        )
                      }
                      className="w-3.5 h-3.5 rounded-full bg-[#28c840]"
                    />
                  </div>

                  <div className="flex items-center gap-2 text-xs text-white/50 uppercase tracking-widest font-bold font-mono">
                    <Folder
                      size={14}
                      className="text-[#2eca8b]"
                    />

                    {p.name.replace(/\s+/g, '_').toLowerCase()}.sh
                  </div>

                  <div className="w-10"></div>
                </div>

                {/* CONTENT */}

                <div className="h-full overflow-hidden bg-gradient-to-b from-[#0a1115] to-[#060b0e] p-6 md:p-8">
                  {/* IMAGE */}

                  <div
                    className={`overflow-hidden rounded-xl border border-white/10 mb-8 ${isMaximized
                      ? "h-[420px]"
                      : "h-[320px]"
                      }`}
                  >
                    <img
                      src={p.img}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* TEXT */}

                  <h3 className="text-3xl font-black font-mono tracking-widest uppercase mb-4 text-[#e1e7ec]">
                    {p.name}
                  </h3>

                  <p className="text-white/60 font-mono text-sm leading-relaxed mb-8 max-w-3xl">
                    {p.desc}
                  </p>

                  {/* TAGS */}

                  <div className="flex flex-wrap gap-3 mb-10">
                    {p.tags.map((tag, j) => (
                      <span
                        key={j}
                        className="px-3 py-1.5 text-xs font-mono text-[#2eca8b] border border-[#2eca8b]/20 bg-[#2eca8b]/10 rounded font-bold tracking-wider"
                      >
                        #{tag.toLowerCase()}
                      </span>
                    ))}
                  </div>

                  {/* FOOTER */}

                  <div
                    className="border-t border-[#2eca8b]/10 pt-6 flex justify-between items-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-xs font-mono font-bold text-[#2eca8b] hover:text-white transition-colors uppercase tracking-widest"
                    >
                      <ExternalLink size={14} />
                      [LIVE]
                    </a>

                    <a
                      href={p.code}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-xs font-mono text-white/50 hover:text-white transition-colors uppercase tracking-widest"
                    >
                      <FaGithub size={14} />
                      source
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL */}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
import parnacareImg from "../assets/project1.png";
import rannagharImg from "../assets/project2.png";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import studentsphereImg from "../assets/project3.png";

function Projects() {
  const data = [
    {
      name: "Parnacare",
      desc: "Smart Panchakarma Therapy Booking System. A holistic health platform with a modern interface.",
      img: parnacareImg,
      tags: ["React", "Tailwind", "Node.js"],
      live: "https://your-live-link.com",
      code: "https://github.com/Subha1818/parnacare"
    },
    {
      name: "Smart Rannaghar",
      desc: "Smart kitchen & diet tracking platform. Beautiful food tracking with dynamic graphs.",
      img: rannagharImg,
      tags: ["React", "Express", "MongoDB"],
      live: "https://your-live-link.com",
      code: "https://github.com/Subha1818/SmartRannaghar"
    },
    {
      name: "Student Sphere",
      desc: "Platform where you can search thousands of scholarships, track exam, explore books, and read real college reviews—all for free..",
      img: studentsphereImg,
      tags: ["HTML", "CSS", "JavaScript"],
      live: "https://subha1818.github.io/Student-Sphere/",
      code: "https://github.com/Subha1818/Student-Sphere"
    }
  ];

  return (
    <section id="projects" className="min-h-screen py-20 px-6 max-w-7xl mx-auto text-white">
      <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Featured Projects</h2>
      <div className="grid md:grid-cols-2 gap-12">
        {data.map((p, i) => (
          <div
            key={i}
            className="group relative rounded-[2rem] bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            {/* Image Banner */}
            <div className="h-64 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity"></div>
              <img src={p.img} alt={p.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out" />
            </div>

            {/* Content Details */}
            <div className="p-8 relative z-20 -mt-6">
              <h3 className="text-2xl font-bold">{p.name}</h3>
              <p className="mt-3 text-slate-300 leading-relaxed text-sm md:text-base">{p.desc}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((tag, j) => (
                  <span key={j} className="text-xs px-3 py-1 bg-white/5 rounded-full border border-white/10 text-slate-300">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between">
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold hover:text-blue-400 transition-colors">
                  <ExternalLink size={16} /> View Live
                </a>

                <a href={p.code} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors">
                  <FaGithub size={16} /> Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Projects;

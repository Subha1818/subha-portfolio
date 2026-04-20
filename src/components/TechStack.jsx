import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaGithub } from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiGreensock } from "react-icons/si";

const techSkills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
  { name: "React", icon: <FaReact className="text-cyan-400" /> },
  { name: "GSAP", icon: <SiGreensock className="text-green-500" /> },
  { name: "Python", icon: <FaPython className="text-blue-400" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-400" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
  { name: "GitHub", icon: <FaGithub className="text-white" /> }
];

function TechStack() {
  return (
    <section className="py-20 bg-slate-900/50 overflow-hidden relative border-y border-white/5">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#020617] to-transparent z-10"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#020617] to-transparent z-10"></div>
      
      <h2 className="text-center text-2xl font-bold text-white mb-10 opacity-80 uppercase tracking-widest">Tech Stack</h2>
      
      <div className="flex w-full overflow-hidden">
        {/* We use w-max to ensure flex container expands to fit content.
            Animating translateX to -50% requires the content to be exactly duplicated. */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...techSkills, ...techSkills].map((tech, i) => (
            <div key={i} className="glass mx-4 px-8 py-4 rounded-2xl flex items-center gap-4 justify-center min-w-[220px] hover:scale-110 transition duration-300 hover:bg-white/10 cursor-pointer">
              <span className="text-3xl">{tech.icon}</span>
              <span className="text-xl font-medium text-white">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;

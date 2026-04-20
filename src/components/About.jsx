import { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GraduationCap, Code2, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const ref = useRef();

  useGSAP(() => {
    gsap.from(ref.current, {
      scrollTrigger: {
        trigger: ref.current,
        start: "top 80%"
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });
  });
  
  return (
    <section id="about" className="min-h-screen py-20 px-6 flex items-center justify-center relative">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] -z-10"></div>
      
      <div ref={ref} className="glass rounded-[2.5rem] p-10 md:p-16 max-w-4xl w-full border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Code2 size={120} />
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">About Me</h2>
        
        <div className="space-y-6 text-lg text-slate-300 leading-relaxed max-w-2xl">
          <p>
            Hello! I am <span className="text-white font-semibold">Subhajit Patra</span>, a passionate frontend developer dedicated to building responsive, intuitive, and highly interactive web experiences.
          </p>
          
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl">
            <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400">
              <GraduationCap size={24} />
            </div>
            <div>
              <h4 className="text-white font-medium">B.Tech Student</h4>
              <p className="text-sm opacity-80">Currently pursuing Bachelor of Technology from TMSL</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl">
            <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400">
              <Sparkles size={24} />
            </div>
            <div>
              <h4 className="text-white font-medium">My Focus</h4>
              <p className="text-sm opacity-80">Creating smooth animations and immersive UIs using modern stacks.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;

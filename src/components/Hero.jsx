import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import heroImage from "../assets/subha.png"; // Importing the existing hero photo

function Hero() {
  const container = useRef();
  const textTitle = useRef();
  const subtitle = useRef();
  const imageContainer = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.fromTo(textTitle.current, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1, ease: "power4.out" })
      .fromTo(subtitle.current, { opacity: 0, y: 20 }, { opacity: 0.8, y: 0, duration: 1, ease: "power3.out" }, "-=0.5")
      .fromTo(imageContainer.current, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.5, ease: "elastic.out(1, 0.5)" }, "-=1");

    // Floating animation for image
    gsap.to(imageContainer.current, {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, { scope: container });

  return (
    <section ref={container} className="min-h-screen pt-20 px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-center md:items-center text-white gap-12">
      {/* Left side text */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left md:w-1/2">
        <div className="glitch-wrapper mb-4">
          <h1
            ref={textTitle}
            className="glitch text-5xl md:text-7xl font-extrabold tracking-tight pb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400"
            data-text="SUBHAJIT PATRA"
          >
            SUBHAJIT PATRA
          </h1>
        </div>
        <p ref={subtitle} className="mt-4 text-xl md:text-2xl font-light text-slate-300 max-w-lg">
          Frontend Developer crafting smooth, immersive web experiences.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
          <a href="#projects" className="px-8 py-3 rounded-full bg-white text-slate-900 font-semibold hover:bg-slate-200 transition duration-300">
            View Work
          </a>
          <a href="#contact" className="px-8 py-3 rounded-full glass font-semibold hover:bg-white/10 transition duration-300 text-white">
            Contact Me
          </a>
          <a href="/Resume.pdf" download="Subhajit_Patra_Resume.pdf" target="_blank" rel="noopener noreferrer" className="px-8 py-3 rounded-full border border-white/20 font-semibold hover:bg-white/10 transition duration-300 text-white flex items-center gap-2">
            My Resume
          </a>
        </div>
      </div>

      {/* Right side circular floating photo */}
      <div className="md:w-1/2 flex justify-center md:justify-end mt-10 md:mt-0 relative">
        <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full w-full h-full z-0"></div>
        <div ref={imageContainer} className="relative z-10 w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.1)]">
          <img src={heroImage} alt="Subhajit Patra" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}
export default Hero;

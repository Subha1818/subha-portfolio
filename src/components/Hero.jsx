import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ParticleBackground from "./ParticleBackground";

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const container = useRef();
  const subtitle = useRef();

  const roles = [
    "Full Stack Developer_",
    "Frontend Architect_",
    "React Enthusiast_",
    "Open to Internships_"
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullText = roles[currentRoleIndex];

    if (!isDeleting && currentText === fullText) {
      // Pause at the end of typing
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && currentText === "") {
      // Move to next role
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      // Typing or Deleting
      const timeout = isDeleting ? 35 : 60;
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + (isDeleting ? -1 : 1)));
      }, timeout);
    }
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, roles]);

  const word = ['S', 'U', 'B', 'H', 'A'];

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.fromTo(container.current.querySelector('.intro-text'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" });

    // Ascii dot-matrix animation
    const asciiTl = gsap.timeline();
    word.forEach((char, index) => {
      asciiTl.to(`.ascii-block-${index}`, {
        opacity: 1,
        duration: 0.01,
        stagger: {
          each: 0.03,
          from: "start"
        }
      });
    });

    tl.add(asciiTl, "-=0.5")
      .fromTo(subtitle.current, { opacity: 0, y: 20 }, { opacity: 0.8, y: 0, duration: 1, ease: "power2.out" }, "-=0.2")
      .fromTo(container.current.querySelector('.cta-buttons'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.6");

    // Scroll-under pinning effect
    gsap.to(container.current, {
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        pin: true,
        pinSpacing: false, // Allows next sections to scroll over
        scrub: true,
      },
      scale: 0.95,
      opacity: 0.3,
      ease: "none"
    });
  }, { scope: container });

  const asciiLetters = {
    S: [
      " ██████ ",
      "██      ",
      " █████  ",
      "     ██ ",
      "██████  "
    ],
    U: [
      "██    ██",
      "██    ██",
      "██    ██",
      "██    ██",
      " ██████ "
    ],
    B: [
      "██████  ",
      "██   ██ ",
      "██████  ",
      "██   ██ ",
      "██████  "
    ],
    H: [
      "██   ██",
      "██   ██",
      "███████",
      "██   ██",
      "██   ██"
    ],
    A: [
      " █████ ",
      "██   ██",
      "███████",
      "██   ██",
      "██   ██"
    ]
  };

  return (
    <section ref={container} className="relative min-h-screen pt-20 px-6 w-full flex flex-col items-center justify-center overflow-hidden z-0">
      <ParticleBackground />

      <div className="max-w-7xl mx-auto w-full flex flex-col items-center justify-center relative z-10 gap-12 text-center">
        <div className="flex flex-col items-center w-full">
          <div className="mb-8 w-full flex flex-col items-center">
            <p className="intro-text text-white/60 font-mono text-lg md:text-3xl mb-6">Hi, I am</p>

            {/* ASCII Art Container */}
            <div className="flex gap-2 sm:gap-3 md:gap-5 lg:gap-6 justify-center w-full">
              {word.map((char, index) => (
                <pre key={index} className="text-cyberGreen font-bold leading-[1.1] text-xs sm:text-base md:text-2xl lg:text-[2.5rem] cursor-default text-left">
                  {asciiLetters[char].map((row, rIndex) => (
                    <div key={rIndex}>
                      {row.split('').map((block, bIndex) => (
                        <span
                          key={bIndex}
                          className={`ascii-block-${index} opacity-0 inline-block`}
                          style={{ width: block === ' ' ? '1ch' : 'auto' }}
                        >
                          {block === ' ' ? '\u00A0' : block}
                        </span>
                      ))}
                    </div>
                  ))}
                </pre>
              ))}
            </div>
          </div>

          <p ref={subtitle} className="mt-6 text-xl md:text-2xl lg:text-3xl font-light text-cyberText/80 font-mono flex items-center justify-center h-10 w-full">
            <span className="mr-3 text-cyberGreen">&gt;</span>
            {currentText}
            <span className="w-4 h-6 ml-1 bg-cyberGreen inline-block animate-pulse"></span>
          </p>

          <div className="cta-buttons mt-14 flex flex-wrap gap-4 justify-center">
            <a href="#projects" className="px-8 py-3 rounded-full bg-cyberGreen/10 border border-cyberGreen text-cyberGreen font-semibold shadow-[0_0_10px_rgba(0,255,156,0.1)] hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,255,156,0.5)] hover:bg-cyberGreen/20 transition-all duration-300 font-mono text-sm">
              [View_Work]
            </a>
            <a href="#contact" className="px-8 py-3 rounded-full glass font-bold text-cyberText hover:border-cyberGreen hover:text-cyberGreen transition-all duration-300 font-mono text-sm">
              Init_Contact
            </a>
            <a href="/Resume_july_2026.pdf" download="Subhajit_Patra_Resume.pdf" target="_blank" rel="noopener noreferrer" className="px-8 py-3 flex items-center rounded-full glass border border-white/10 font-bold text-cyberText hover:border-cyberGreen/50 hover:text-cyberGreen transition-all duration-300 gap-2 font-mono text-sm">
              Fetch_Resume()
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;

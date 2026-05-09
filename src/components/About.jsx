import { useEffect, useRef, useState } from "react";
import photo1 from "../assets/subha1.png";
import photo2 from "../assets/subha2.jpeg";
import photo3 from "../assets/subha3.jpeg";
import photo4 from "../assets/subha4.jpeg";

function PhotoSlideshow() {
  const photos = [photo1, photo2, photo3, photo4];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % photos.length);
    }, 2000); // 2 seconds per photo

    return () => clearInterval(timer);
  }, [photos.length]);

  return (
    <div className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-2xl overflow-hidden border-1 border-[#39ff8a] shadow-[0_0_28px_rgba(57,255,138,0.15)] bg-[#0a1115] shrink-0">
      {photos.map((photo, index) => (
        <img
          key={index}
          src={photo}
          alt={`Slide ${index + 1}`}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: currentIndex === index ? 1 : 0, transition: "opacity 600ms ease-in-out" }}
        />
      ))}
    </div>
  );
}
function About() {
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // If the element is the timeline container, animate the spine
            if (entry.target.classList.contains("spine-trigger")) {
              const spine = entry.target.querySelector('.spine-active');
              if (spine) spine.style.height = '100%';
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      const elements = containerRef.current.querySelectorAll(".observe-me, .spine-trigger");
      elements.forEach((el) => observer.observe(el));
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section id="about" ref={containerRef} className="py-24 px-6 md:px-12 bg-[#060b0e] text-white overflow-hidden relative min-h-screen flex items-center">
      <div className="max-w-5xl mx-auto w-full">
        {/* SECTION HEADER */}
        <div className="observe-me opacity-0 translate-y-5 transition-all duration-600 ease-out mb-16">
          <p className="font-['JetBrains_Mono'] text-[#2eca8b] text-sm md:text-base tracking-widest uppercase flex items-center">
            / about_me <span className="ml-4 h-[1px] bg-[#2eca8b]/40 grow max-w-[200px]"></span>
          </p>
        </div>

        <div className="flex flex-col-reverse md:flex-row gap-12 md:gap-16 items-center md:items-start mb-24 w-full">
          {/* LEFT COLUMN: IDENTITY & TIMELINE */}
          <div className="flex-1 w-full">
            {/* IDENTITY BLOCK */}
            <div className="observe-me opacity-0 translate-y-[20px] transition-all duration-600 ease-out mb-16">
              <p className="font-['DM_Sans'] font-light text-lg md:text-xl lg:text-2xl text-white/70 max-w-3xl leading-relaxed md:leading-relaxed">
                Hi, I'm Subhajit Patra — I got into coding because I loved the idea of building something from nothing. That curiosity turned into a craft. I'm a design-first frontend developer who obsesses over animations and colour palettes, believing that good design feels invisible — it guides people naturally without making them think about how to use it. When I'm not pushing pixels, I'm behind a camera, sketching ideas, or playing tabla.
              </p>
            </div>

            {/* EDUCATION TIMELINE */}
            <div className="spine-trigger relative pl-8 md:pl-12">
              {/* Spine Background Line */}
              <div className="absolute top-0 bottom-0 left-[11px] md:left-[15px] w-[2px] bg-white/10 rounded-full"></div>
              {/* Animated Spine Line */}
              <div
                className="spine-active absolute top-0 left-[11px] md:left-[15px] w-[2px] bg-[#2eca8b] rounded-full shadow-[0_0_10px_rgba(46,202,139,0.8)]"
                style={{
                  height: '0%',
                  transitionProperty: 'height',
                  transitionDuration: '1.4s',
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)'
                }}
              ></div>

              {/* Cards */}
              <div className="space-y-12">
                {/* Card 1 */}
                <div className="observe-me opacity-0 -translate-x-[20px] transition-all duration-600 ease-out relative group" style={{ transitionDelay: '0ms' }}>
                  <div className="absolute top-[32px] -left-[45px] md:-left-[49px] w-4 h-4 rounded-full bg-[#2eca8b] border-4 border-[#060b0e] z-10 transition-transform group-hover:scale-125 shadow-[0_0_10px_rgba(46,202,139,0.8)]"></div>
                  <div className="bg-[#0a1115] border border-white/5 p-6 md:p-8 rounded-2xl relative overflow-hidden transition-all duration-300 hover:border-[#2eca8b]/50 hover:shadow-[0_4px_30px_rgba(46,202,139,0.15)] hover:-translate-y-1 group hover:bg-[#0c161b]">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#2eca8b] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                      <h3 className="font-['DM_Sans'] text-2xl md:text-3xl font-bold text-white transition-colors group-hover:text-[#2eca8b]">B.Tech CSE at TMSL Kolkata</h3>
                      <span className="font-['JetBrains_Mono'] text-[#2eca8b] text-sm md:text-base mt-3 md:mt-0 px-3 py-1 bg-[#2eca8b]/10 rounded-md block w-fit">2024–Present</span>
                    </div>
                    <p className="font-['JetBrains_Mono'] text-[#2eca8b]/80 text-xs md:text-sm mt-5 tracking-wide">// building at the intersection of design and engineering</p>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="observe-me opacity-0 -translate-x-[20px] transition-all duration-600 ease-out relative group" style={{ transitionDelay: '150ms' }}>
                  <div className="absolute top-[32px] -left-[45px] md:-left-[49px] w-4 h-4 rounded-full bg-white/30 border-4 border-[#060b0e] z-10 transition-colors group-hover:bg-[#2eca8b]/50"></div>
                  <div className="bg-[#0a1115]/80 border border-white/5 p-6 md:p-8 rounded-2xl relative overflow-hidden transition-all duration-300 hover:border-white/15 hover:-translate-y-1 group">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="font-['DM_Sans'] text-xl md:text-2xl font-bold text-white">Higher Secondary XII</h3>
                      <span className="font-['JetBrains_Mono'] text-white/60 text-sm mt-2 md:mt-0">2021–2023</span>
                    </div>
                    <p className="font-['JetBrains_Mono'] text-white/40 text-xs md:text-sm mt-5 tracking-wide">// where curiosity became direction</p>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="observe-me opacity-0 -translate-x-[20px] transition-all duration-600 ease-out relative group" style={{ transitionDelay: '300ms' }}>
                  <div className="absolute top-[32px] -left-[45px] md:-left-[49px] w-4 h-4 rounded-full bg-white/20 border-4 border-[#060b0e] z-10 transition-colors group-hover:bg-white/40"></div>
                  <div className="bg-[#0a1115]/60 border border-white/5 p-6 md:p-8 rounded-2xl relative overflow-hidden transition-all duration-300 hover:border-white/10 hover:-translate-y-1 group opacity-80 hover:opacity-100">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="font-['DM_Sans'] text-lg md:text-xl font-bold text-white">Secondary X</h3>
                      <span className="font-['JetBrains_Mono'] text-white/40 text-sm mt-2 md:mt-0">Until 2021</span>
                    </div>
                    <p className="font-['JetBrains_Mono'] text-white/30 text-xs md:text-sm mt-5 tracking-wide">// National Means-cum-Merit Scholarship holder — where it all began</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: PHOTO SLIDESHOW */}
          <div className="observe-me opacity-0 translate-y-[20px] transition-all duration-600 ease-out delay-200 md:w-auto flex justify-center">
            <PhotoSlideshow />
          </div>
        </div>

        {/* CURRENT FOCUS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="observe-me opacity-0 translate-y-[20px] transition-all duration-600 ease-out bg-[#0a1115] p-8 md:p-10 rounded-3xl border border-white/5 relative group hover:border-[#2eca8b]/40 hover:shadow-[0_10px_40px_rgba(46,202,139,0.08)] hover:-translate-y-2">
            <div className="absolute top-8 right-8 font-['JetBrains_Mono'] text-white/5 group-hover:text-[#2eca8b]/20 text-5xl font-light transition-all duration-500 transform group-hover:scale-110 group-hover:-rotate-6">&lt;/&gt;</div>
            <span className="font-['JetBrains_Mono'] text-xs md:text-sm text-[#2eca8b] mb-8 block tracking-wide">[what_i_am_building]</span>
            <h3 className="font-['Syne'] text-2xl md:text-3xl font-bold mb-4 text-white">Building in public</h3>
            <p className="font-['DM_Sans'] text-white/60 font-light leading-relaxed text-base md:text-lg">
              I'm currently deep in React, building full-stack projects that feel as good as they function. Every project is a chance to close the gap between a design that looks great in Figma and one that actually feels great in a browser — through motion, detail, and a lot of iteration.
            </p>
          </div>

          <div className="observe-me opacity-0 translate-y-[20px] transition-all duration-600 ease-out delay-150 bg-[#0a1115] p-8 md:p-10 rounded-3xl border border-white/5 relative group hover:border-[#2eca8b]/40 hover:shadow-[0_10px_40px_rgba(46,202,139,0.08)] hover:-translate-y-2">
            <div className="absolute top-8 right-8 font-['JetBrains_Mono'] text-white/5 group-hover:text-[#2eca8b]/20 text-5xl font-light transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-6">&#123; &#125;</div>
            <span className="font-['JetBrains_Mono'] text-xs md:text-sm text-[#2eca8b] mb-8 block tracking-wide">[passion.exe]</span>
            <h3 className="font-['Syne'] text-2xl md:text-3xl font-bold mb-4 text-white">The craft of feel</h3>
            <p className="font-['DM_Sans'] text-white/60 font-light leading-relaxed text-base md:text-lg">
              Photography taught me composition. Drawing taught me patience. Design taught me restraint. I bring all of it into how I build — obsessing over the colour, the timing of an animation, the weight of a font — because the best interfaces don't just work, they resonate.
            </p>
          </div>
        </div>

        {/* FUN FACT */}
        <div className="observe-me opacity-0 translate-y-[20px] transition-all duration-600 ease-out">
          <div className="group relative bg-[#0a1115] border border-white/5 rounded-full p-2 md:p-3 flex flex-col md:flex-row items-center gap-4 md:gap-8 overflow-hidden hover:border-white/10 hover:bg-[#0c161b] transition-all duration-500">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#2eca8b] to-transparent opacity-0 group-hover:opacity-100 blur-[3px] transition-opacity duration-700"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#2eca8b] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

            <div className="bg-[#2eca8b]/10 text-[#2eca8b] px-6 md:px-8 py-3 md:py-4 rounded-full font-['JetBrains_Mono'] text-sm shrink-0 whitespace-nowrap shadow-[inset_0_0_10px_rgba(46,202,139,0.1)]">
              fun_fact()
            </div>
            <p className="font-['DM_Sans'] text-white/70 font-light px-4 pb-4 md:pb-0 text-center md:text-left w-full text-base md:text-lg pr-6">
              I can debug complex CSS grid layouts faster than I can find my own keys.
            </p>
          </div>
        </div>

      </div>

      {/* Required CSS to make IntersectionObserver effects visible */}
      <style>{`
        .is-visible.observe-me {
          opacity: 1 !important;
          transform: translate(0, 0) !important;
        }
      `}</style>
    </section>
  );
}

export default About;

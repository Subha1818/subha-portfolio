import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import ph1 from "../assets/ph1.jpg";
import ph2 from "../assets/ph2.jpg";
import ph23 from "../assets/ph23.jpg";
import ph5 from "../assets/ph5.jpg";
import ph4 from "../assets/ph4.jpg";
import ph6 from "../assets/ph6.jpg";
import ph8 from "../assets/ph8.jpg";
import ph9 from "../assets/ph9.jpg";
import ph10 from "../assets/ph10.jpg";
import ph13 from "../assets/ph13.jpg";
import ph14 from "../assets/ph14.jpg";
import ph15 from "../assets/ph15.jpg";
import ph16 from "../assets/ph16.jpg";
import ph17 from "../assets/ph17.jpg";
import ph18 from "../assets/ph18.jpg";
import ph21 from "../assets/ph21.jpg";
import ph22 from "../assets/ph22.jpg";
import ph24 from "../assets/ph24.jpg";
import ph25 from "../assets/ph25.webp";
import ph26 from "../assets/ph26.jpg";


gsap.registerPlugin(ScrollTrigger);

const row1Images = [ph1, ph26, ph5, ph25, ph10, ph6, ph23, ph16, ph22, ph8];
const row2Images = [ph14, ph24, ph18, ph13, ph17, ph21, ph2, ph9, ph15, ph4];

export default function Creative() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const row1 = document.querySelector(".row-1-wrapper");
    const row2 = document.querySelector(".row-2-wrapper");

    gsap.set(row1, { x: "-50vw", opacity: 0 });
    gsap.set(row2, { x: "50vw", opacity: 0 });

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 75%",
      onEnter: () => {
        gsap.to(row1, { x: 0, opacity: 1, duration: 0.7, ease: "power2.out" });
        gsap.to(row2, {
          x: 0, opacity: 1, duration: 0.7, ease: "power2.out", onComplete: () => {
            const container = document.querySelector(".marquee-container");
            if (container) container.classList.add("start-scroll");
          }
        });
      }
    });
  }, { scope: containerRef });

  return (
    <section
      id="creative"
      ref={containerRef}
      className="py-28 w-full text-white relative overflow-hidden"
    >
      <style>{`
        @keyframes scrollMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333333%); }
        }
        .marquee-row-1 {
          animation: scrollMarquee 40s linear infinite;
          animation-play-state: paused;
        }
        .marquee-row-2 {
          animation: scrollMarquee 55s linear infinite reverse;
          animation-play-state: paused;
        }
        .start-scroll .marquee-row-1,
        .start-scroll .marquee-row-2 {
          animation-play-state: running;
        }
        .marquee-container:hover .marquee-row-1,
        .marquee-container:hover .marquee-row-2 {
          animation-play-state: paused !important;
        }
        .marquee-container:hover .marquee-img {
          opacity: 0.4;
        }
        .marquee-container .marquee-img:hover {
          opacity: 1;
          transform: scale(1.07);
        }
        .marquee-img {
          transition: opacity 0.3s ease, transform 0.3s ease;
        }
      `}</style>

      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-6 mb-16 relative z-50">
        <div className="flex flex-col items-center md:items-start gap-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-widest font-mono w-full justify-center md:justify-start flex">
            <span className="text-[#2eca8b] mr-2">/</span>creative.exe
          </h2>
          <p className="text-white/60 font-mono text-sm tracking-widest text-center md:text-left uppercase">
            <span className="text-[#2eca8b] mr-2">//</span>When I'm not building interfaces, I'm composing frames.
          </p>
        </div>
      </div>

      {/* MARQUEE */}
      <div className="marquee-container flex flex-col gap-[14px] w-full overflow-hidden">

        {/* ROW 1 */}
        <div className="row-1-wrapper opacity-0 flex">
          <div className="marquee-row-1 flex w-max">
            {[...row1Images, ...row1Images, ...row1Images].map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Creative Shot"
                className="marquee-img h-[260px] w-auto object-cover rounded-[12px] mr-[14px]"
              />
            ))}
          </div>
        </div>

        {/* ROW 2 */}
        <div className="row-2-wrapper opacity-0 flex">
          <div className="marquee-row-2 flex w-max">
            {[...row2Images, ...row2Images, ...row2Images].map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Creative Shot"
                className="marquee-img h-[260px] w-auto object-cover rounded-[12px] mr-[14px]"
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

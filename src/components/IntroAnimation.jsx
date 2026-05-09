import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function IntroAnimation({ onComplete }) {
  const containerRef = useRef();
  const textRef = useRef();
  const skipRef = useRef();

  const messages = ["initializing subha's portfolio..."];
  const [currentMessage, setCurrentMessage] = useState(messages[0]);
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    if (msgIndex < messages.length) {
      setCurrentMessage(""); // Clear text before typing

      let charIndex = 0;
      const typeInterval = setInterval(() => {
        if (charIndex <= messages[msgIndex].length) {
          setCurrentMessage(messages[msgIndex].substring(0, charIndex));
          charIndex++;
        } else {
          clearInterval(typeInterval);
          setTimeout(() => {
            setMsgIndex((prev) => prev + 1);
          }, 800); // Wait before next message
        }
      }, 50); // Typing speed

      return () => clearInterval(typeInterval);
    } else {
      // Finished all messages, animate out
      finishIntro();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [msgIndex]);

  const finishIntro = () => {
    gsap.to(containerRef.current, {
      opacity: 0,
      y: -50,
      duration: 1,
      ease: "power2.inOut",
      onComplete: () => {
        if (onComplete) onComplete();
      }
    });
  };

  useGSAP(() => {
    gsap.fromTo(skipRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, delay: 2 }
    );
  });

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cyberBlack text-cyberGreen font-mono"
    >
      <div className="text-xl md:text-2xl tracking-wide h-10 flex items-center">
        <span ref={textRef}>{currentMessage}</span>
        <span className="w-3 h-6 bg-cyberGreen ml-2 animate-pulse shadow-[0_0_10px_#00FF9C]"></span>
      </div>

      <button
        ref={skipRef}
        onClick={finishIntro}
        className="absolute bottom-10 px-6 py-2 rounded-full border border-cyberGreen/30 text-xs font-mono hover:bg-cyberGreen/10 hover:shadow-[0_0_15px_rgba(0,255,156,0.3)] transition-all duration-300 text-cyberGreen lowercase"
      >
        [skip]
      </button>
    </div>
  );
}

export default IntroAnimation;

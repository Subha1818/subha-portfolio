import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function Loader() {
  const loaderRef = useRef();

  useGSAP(() => {
    gsap.to(loaderRef.current, {
      opacity: 0,
      duration: 1.5,
      delay: 1.5,
      pointerEvents: "none"
    });
  });

  return (
    <div ref={loaderRef} className="fixed top-0 left-0 w-full h-full bg-black text-white flex items-center justify-center z-50">
      <h1 className="text-2xl animate-pulse">Loading...</h1>
    </div>
  );
}

export default Loader;
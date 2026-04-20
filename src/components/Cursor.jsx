// import { useEffect, useRef } from "react";
// import gsap from "gsap";

// function Cursor() {
//   const cursor = useRef();

//   useEffect(() => {
//     const move = (e) => {
//       gsap.to(cursor.current, {
//         x: e.clientX,
//         y: e.clientY,
//         duration: 0.2
//       });
//     };

//     window.addEventListener("mousemove", move);

//     return () => window.removeEventListener("mousemove", move);
//   }, []);

//   return (
//     <div
//       ref={cursor}
//       className="fixed top-0 left-0 w-5 h-5 bg-white rounded-full pointer-events-none z-50"
//     />
//   );
// }

// export default Cursor;

import { useEffect, useRef } from "react";
import gsap from "gsap";

function Cursor() {
  const cursor = useRef();

  useEffect(() => {
    const move = (e) => {
      gsap.to(cursor.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.2
      });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={cursor}
      className="fixed top-0 left-0 w-6 h-6 border border-white rounded-full pointer-events-none z-50"
    />
  );
}
export default Cursor;
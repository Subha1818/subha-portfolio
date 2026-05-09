import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Creative from "./components/Creative";
import Contact from "./components/Contact";
import IntroAnimation from "./components/IntroAnimation";
import Cursor from "./components/Cursor";
import SmoothScroll from "./components/SmoothScroll";
import Ticker from "./components/Ticker";
import Certificates from "./components/Certificates";
import GithubActivity from "./components/GithubActivity";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      <SmoothScroll />
      <Cursor />
      {showIntro && <IntroAnimation onComplete={() => setShowIntro(false)} />}
      <Navbar />
      <Hero />
      <div className="relative z-40 bg-[#060b0e] rounded-t-[20px] sm:rounded-t-[40px] shadow-[0_-20px_40px_rgba(0,0,0,0.5)] flex flex-col">
        <Ticker />
        <About />
        <GithubActivity />
        <TechStack />
        <Projects />
        <Creative />
        <Certificates />
        <Contact />
      </div>
    </>
  );
}

export default App;
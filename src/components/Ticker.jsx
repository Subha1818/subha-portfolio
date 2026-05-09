function Ticker() {
  const text = "Currently building → a new full-stack app · Open to internships · Based in Kolkata, India · ";
  
  return (
    <div className="w-full bg-cyberGreen/10 text-cyberGreen py-3 overflow-hidden border-y border-cyberGreen/20">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] whitespace-nowrap">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center text-sm md:text-base font-medium uppercase tracking-widest px-4 font-mono">
            {text}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Ticker;

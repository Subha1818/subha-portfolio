function Navbar() {
  return (
    <nav className="fixed top-0 w-full px-6 py-4 backdrop-blur-lg bg-cyberBlack/80 border-b border-cyberGreen/20 text-cyberText flex justify-between z-40 transition-colors duration-300">
      <h2 className="text-xl font-bold tracking-widest cursor-pointer hover:text-cyberGreen hover:drop-shadow-[0_0_8px_rgba(0,255,156,0.8)] transition-all">SUBHA</h2>
      <div className="space-x-6 font-medium text-sm md:text-base border border-cyberPanel bg-cyberPanel/50 px-6 py-2 rounded-full hidden md:block">
        <a href="#about" className="hover:text-cyberGreen transition-colors">About</a>
        <a href="#projects" className="hover:text-cyberGreen transition-colors">Projects</a>
        <a href="#certificates" className="hover:text-cyberGreen transition-colors">Certificates</a>
        <a href="#contact" className="hover:text-cyberGreen transition-colors">Contact</a>
      </div>
      {/* Mobile nav fallback, keeps basic layout for small screens */}
      <div className="space-x-4 font-medium text-sm md:hidden flex items-center">
        <a href="#about" className="hover:text-cyberGreen transition-colors">About</a>
        <a href="#projects" className="hover:text-cyberGreen transition-colors">Projects</a>
        <a href="#contact" className="hover:text-cyberGreen transition-colors">Contact</a>
      </div>
    </nav>
  );
}
export default Navbar;
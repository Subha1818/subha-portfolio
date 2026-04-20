function Navbar() {
  return (
    <nav className="fixed top-0 w-full p-4 backdrop-blur-md bg-white/10 text-white flex justify-between z-40">
      <h2>Subhajit</h2>
      <div className="space-x-4">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}
export default Navbar;
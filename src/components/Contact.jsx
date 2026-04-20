import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaPaperPlane } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative border-t border-white/5 bg-slate-900/30">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-blue-500/10 blur-[100px] -z-10 rounded-full"></div>

      <div className="max-w-6xl mx-auto glass p-8 md:p-16 rounded-[3rem] overflow-hidden relative">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Let's Work Together</h2>
        <p className="text-slate-300 text-lg mb-12 text-center max-w-2xl mx-auto">
          Currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Form Section */}
          <div className="md:w-3/5">
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-slate-300 pl-2">Name</label>
                <input type="text" id="name" placeholder="John Doe" className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-500" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-300 pl-2">Email</label>
                <input type="email" id="email" placeholder="john@example.com" className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-500" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-300 pl-2">Write a message</label>
                <textarea id="message" rows="4" placeholder="Hello, I'd like to talk about..." className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-500 resize-none"></textarea>
              </div>
              <button
                type="submit"
                className="mt-2 flex items-center justify-center gap-3 w-full md:w-auto px-8 py-4 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-bold transition-colors duration-300"
              >
                Submit <FaPaperPlane />
              </button>
            </form>
          </div>

          {/* Social Details Section */}
          <div className="md:w-2/5 flex flex-col justify-center gap-8 pl-0 md:pl-8 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-2">Connect with me</h3>
              <p className="text-slate-400">Feel free to reach out across any of these platforms.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a href="mailto:subhajitpatra1818@gmail.com" className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-white/5 hover:bg-red-500/20 border border-transparent hover:border-red-500/50 transition-all text-white group">
                <FaEnvelope size={32} className="text-red-400 group-hover:scale-110 transition-transform" />
                <span className="font-medium">Email</span>
              </a>
              <a href="https://github.com/Subha1818" className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-white/5 hover:bg-slate-700 border border-transparent hover:border-slate-500 transition-all text-white group">
                <FaGithub size={32} className="text-slate-400 group-hover:text-white group-hover:scale-110 transition-all" />
                <span className="font-medium">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/subhajit-patra-001755356" className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-white/5 hover:bg-blue-600/20 border border-transparent hover:border-blue-500/50 transition-all text-white group">
                <FaLinkedin size={32} className="text-blue-500 group-hover:scale-110 transition-all" />
                <span className="font-medium">LinkedIn</span>
              </a>
              <a href="https://www.instagram.com/subha.x_18?igsh=MTkyaHJoMjQza2ZmMw==" className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-white/5 hover:bg-pink-600/20 border border-transparent hover:border-pink-500/50 transition-all text-white group">
                <FaInstagram size={32} className="text-pink-500 group-hover:scale-110 transition-all" />
                <span className="font-medium">Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-12 text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Subhajit Patra. Built with React & Tailwind.</p>
      </div>
    </section>
  );
}
export default Contact;
import { useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaPaperPlane } from "react-icons/fa";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();
  const [toast, setToast] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_placeholder',
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_placeholder',
      form.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'public_key_placeholder'
    ).then(() => {
      setToast({ type: 'success', msg: "Message sent! I'll get back to you soon." });
      form.current.reset();
      setTimeout(() => setToast(null), 4000);
    }, () => {
      setToast({ type: 'error', msg: "Failed to send message. Please try again." });
      setTimeout(() => setToast(null), 4000);
    });
  };

  return (
    <section id="contact" className="py-24 px-6 relative border-t border-cyberGreen/10 bg-cyberBlack">
      <div className="max-w-6xl mx-auto glass p-8 md:p-16 rounded-[3rem] overflow-hidden relative border border-cyberGreen/20 shadow-[0_0_20px_rgba(0,255,156,0.05)]">
        <h2 className="text-4xl md:text-5xl font-bold text-cyberText mb-4 text-center">Let's Work Together</h2>
        <p className="text-cyberText/60 text-lg mb-12 text-center max-w-2xl mx-auto font-mono text-sm md:text-base">
          Currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Form Section */}
          <div className="md:w-3/5">
            <form ref={form} className="flex flex-col gap-6" onSubmit={sendEmail}>
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-cyberGreen pl-2 font-mono">_Name</label>
                <input type="text" name="user_name" id="name" required placeholder="[YOUR_NAME]" className="w-full bg-cyberBlack/60 border border-cyberGreen/20 rounded-2xl px-6 py-4 text-cyberText focus:outline-none focus:border-cyberGreen focus:shadow-[0_0_10px_rgba(0,255,156,0.3)] transition-all placeholder:text-cyberText/20" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-cyberGreen pl-2 font-mono">_Email</label>
                <input type="email" name="user_email" id="email" required placeholder="[EMAIL_ADDRESS]" className="w-full bg-cyberBlack/60 border border-cyberGreen/20 rounded-2xl px-6 py-4 text-cyberText focus:outline-none focus:border-cyberGreen focus:shadow-[0_0_10px_rgba(0,255,156,0.3)] transition-all placeholder:text-cyberText/20" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-cyberGreen pl-2 font-mono">_Message</label>
                <textarea name="message" id="message" required rows="4" placeholder="Hello, I'd like to talk about..." className="w-full bg-cyberBlack/60 border border-cyberGreen/20 rounded-2xl px-6 py-4 text-cyberText focus:outline-none focus:border-cyberGreen focus:shadow-[0_0_10px_rgba(0,255,156,0.3)] transition-all placeholder:text-cyberText/20 resize-none"></textarea>
              </div>

              <button
                type="submit"
                className="mt-2 flex items-center justify-center gap-3 w-full md:w-auto px-8 py-4 rounded-full bg-cyberGreen/10 border border-cyberGreen hover:bg-cyberGreen/20 text-cyberGreen font-bold transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,255,156,0.5)] hover:-translate-y-1"
              >
                Submit_Request <FaPaperPlane />
              </button>
            </form>
          </div>

          {/* Social Details Section */}
          <div className="md:w-2/5 flex flex-col justify-center gap-8 pl-0 md:pl-8 border-t md:border-t-0 md:border-l border-cyberGreen/10 pt-8 md:pt-0">
            <div>
              <h3 className="text-2xl font-bold text-cyberText mb-2">Connect with me</h3>
              <p className="text-cyberText/50 font-mono text-sm md:text-base">Feel free to reach out across any of these platforms.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a href="mailto:subhajitpatra1818@gmail.com" className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-cyberPanel/30 hover:bg-cyberPanel/80 border border-cyberGreen/10 hover:border-cyberGreen/50 transition-all text-cyberText group">
                <FaEnvelope size={32} className="text-[#FF003C] group-hover:drop-shadow-[0_0_8px_#FF003C] group-hover:scale-110 transition-all" />
                <span className="font-medium">Email</span>
              </a>
              <a href="https://github.com/Subha1818" className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-cyberPanel/30 hover:bg-cyberPanel/80 border border-cyberGreen/10 hover:border-cyberGreen/50 transition-all text-cyberText group">
                <FaGithub size={32} className="text-cyberText group-hover:drop-shadow-[0_0_8px_white] group-hover:scale-110 transition-all" />
                <span className="font-medium">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/subhajit-patra-001755356" className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-cyberPanel/30 hover:bg-cyberPanel/80 border border-cyberGreen/10 hover:border-[#0077b5] transition-all text-cyberText group">
                <FaLinkedin size={32} className="text-[#0077b5] group-hover:drop-shadow-[0_0_8px_#0077b5] group-hover:scale-110 transition-all" />
                <span className="font-medium">LinkedIn</span>
              </a>
              <a href="https://www.instagram.com/subha.x_18?igsh=MTkyaHJoMjQza2ZmMw==" className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-cyberPanel/30 hover:bg-cyberPanel/80 border border-cyberGreen/10 hover:border-[#E1306C] transition-all text-cyberText group">
                <FaInstagram size={32} className="text-[#E1306C] group-hover:drop-shadow-[0_0_8px_#E1306C] group-hover:scale-110 transition-all" />
                <span className="font-medium">Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full shadow-[0_0_20px_rgba(0,255,156,0.3)] glass text-cyberText font-medium border border-cyberGreen animate-bounce bg-cyberPanel z-50 flex items-center gap-2">
          {toast.type === 'success' ? '/>' : 'ERR'} {toast.msg}
        </div>
      )}

      <div className="text-center mt-12 text-cyberGreen/50 text-xs font-mono tracking-wide">
        <p>© {new Date().getFullYear()} Made with ❤️ by Subha</p>
      </div>
    </section>
  );
}
export default Contact;
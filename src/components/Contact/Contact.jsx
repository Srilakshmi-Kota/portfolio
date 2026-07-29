import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-950 text-white">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-6">
          Let's Connect
        </h2>

        <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-8 mb-12">
          I'm currently seeking Software Engineer and Java Backend Developer
          opportunities. Feel free to reach out if you'd like to collaborate,
          discuss an opportunity, or connect.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6">

          {/* Email */}
          <a
            href="mailto:saraswathi.kota18@gmail.com"
            className="flex items-center justify-center gap-3 bg-slate-800 px-6 py-4 rounded-xl border border-slate-700 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
          >
            <FaEnvelope />
            Email
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Srilakshmi-Kota"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-slate-800 px-6 py-4 rounded-xl border border-slate-700 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
          >
            <FaGithub />
            GitHub
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/srilakshmi-saraswathi-kota-139ba4294"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-slate-800 px-6 py-4 rounded-xl border border-slate-700 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
          >
            <FaLinkedin />
            LinkedIn
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;
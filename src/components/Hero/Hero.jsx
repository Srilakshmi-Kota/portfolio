import profile from "../../assets/images/profile.png";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <motion.div
  initial={{ opacity: 0, x: -60 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              Srilakshmi <br />
              Saraswathi Kota
            </h1>

            <h2 className="text-2xl text-cyan-400 mt-6 font-semibold">
 <Typewriter
  words={[
    "Java Backend Developer",
    "Spring Boot Developer",
    "AI Enthusiast",
    "Full-Stack Developer",
  ]}
    loop={0}
    cursor
    cursorStyle="|"
    typeSpeed={80}
    deleteSpeed={50}
    delaySpeed={1800}
  />
</h2>
            <p className="text-slate-400 mt-6 text-lg leading-8 max-w-xl">
  Passionate Software Developer with a strong foundation in Java,
  Spring Boot, and modern web technologies. Enthusiastic about
  Artificial Intelligence, backend engineering, and building scalable
  applications that solve real-world problems through clean,
  efficient code.
</p>

           <div className="flex gap-4 mt-8">
  <a
    href="#projects"
    className="px-8 py-4 bg-cyan-500 text-white rounded-full hover:bg-cyan-400 transition"
  >
    View Projects
  </a>
</div>
<div className="flex items-center gap-6 mt-8 text-3xl text-slate-400">

  <a
    href="https://github.com/Srilakshmi-Kota"
    target="_blank"
    rel="noopener noreferrer"
    className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-cyan-500 hover:text-white hover:border-cyan-500 hover:scale-110 transition-all duration-300"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/srilakshmi-saraswathi-kota-139ba4294"
    target="_blank"
    rel="noopener noreferrer"
    className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-cyan-500 hover:text-white hover:border-cyan-500 hover:scale-110 transition-all duration-300"
  >
    <FaLinkedin />
  </a>

  <a
    href="mailto:saraswathi.kota18@gmail.com"
    className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-cyan-500 hover:text-white hover:border-cyan-500 hover:scale-110 transition-all duration-300"
  >
    <FaEnvelope />
  </a>

</div>

          </motion.div>

          {/* Right Side */}
          <div className="flex justify-center">
            <motion.div
  initial={{ opacity: 0, x: 60 }}
  animate={{
    opacity: 1,
    x: 0,
    y: [0, -12, 0],
  }}
  transition={{
    opacity: { duration: 0.8 },
    x: { duration: 0.8 },
    y: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }}
  className="relative w-80 h-80 rounded-full border-4 border-cyan-400 p-2 shadow-[0_0_60px_rgba(34,211,238,0.45)]"
>
  <img
    src={profile}
    alt="Srilakshmi"
    className="w-full h-full rounded-full object-cover"
  />
</motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
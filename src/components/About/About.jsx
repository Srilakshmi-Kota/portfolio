import { FaGraduationCap, FaCode, FaBrain } from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="py-24 bg-slate-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          About Me
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}
          <div>
            <h3 className="text-3xl font-bold text-cyan-400 mb-6">
              Passionate Software Developer
            </h3>

            <p className="text-slate-300 leading-8 text-lg">
              I am a Computer Science student with a strong passion for
              Java, Spring Boot, Full-Stack Development, and Artificial
              Intelligence. I enjoy building scalable applications,
              solving real-world problems, and continuously learning new
              technologies to become a better software engineer.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-10">

  


</div>
          </div>

          {/* Right Side */}
          <div className="grid grid-cols-1 gap-6">

            <div className="bg-slate-800 rounded-2xl p-6 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300 ...">
              <FaGraduationCap className="text-cyan-400 text-3xl" />
              <div>
                <h4 className="font-bold text-xl">Education</h4>
                <p>Integrated Mtech in Computer Science and Engineering 
                  at Vellore Institute of Technology - Amaravathi</p>
                
              </div>
            </div>

            
            <div className="bg-slate-800 rounded-2xl p-6 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300 ...">
              <FaBrain className="text-cyan-400 text-3xl" />
              <div>
                <h4 className="font-bold text-xl">Interests</h4>
                <p>Java</p>
                <p>Spring Boot • Backend Engineer • React</p>
                <p> Artificial Intelligence & Machine Learning</p>
                <p> Full-Stack Development </p>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
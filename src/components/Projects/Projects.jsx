function Projects() {
  const featuredProjects = [
    {
      title: "CodeAtlas",
      description:
        "AI-powered code documentation platform that analyzes GitHub repositories and generates structured documentation to help developers understand codebases more efficiently.",
      tech: ["Java", "Spring Boot", "React", "Gemini API"],
      github: "https://github.com/Srilakshmi-Kota/CodeAtlas",
      demo: "https://code-atlas-sand.vercel.app/",
    },
    {
      title: "ChatApp",
      description:
        "Real-time chat application with secure authentication and instant messaging using modern web technologies.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
      github: "https://github.com/Srilakshmi-Kota/ChatApp",
      demo: "https://chat-app-topaz-xi-jmcwo17peb.vercel.app/",
    },
  ];

  const otherProjects = [
    {
      title: "Sentiment Analysis",
      description:
        "Deep learning model for classifying text sentiment into positive, negative, and neutral categories.",
      tech: ["Python", "TensorFlow", "NLP"],
    },
    {
      title: "Portfolio Website",
      description:
        "Personal portfolio showcasing projects, skills, certifications, and contact information.",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
    },
  ];

  return (
    <section id="projects" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          Projects
        </h2>

        {/* Featured Projects */}
        <h3 className="text-2xl font-semibold text-cyan-400 mb-8">
          Featured Projects
        </h3>

        <div className="space-y-8">

          {featuredProjects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
            >
              <h4 className="text-2xl font-bold mb-4">
                {project.title}
              </h4>

              <p className="text-slate-300 leading-7 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-slate-700 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 transition"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  className="px-5 py-2 rounded-lg border border-cyan-400 hover:bg-cyan-500 transition"
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}

        </div>

        {/* Other Projects */}
        <h3 className="text-2xl font-semibold text-cyan-400 mt-16 mb-8">
          Other Notable Projects
        </h3>

        <div className="grid md:grid-cols-2 gap-8">

          {otherProjects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
            >
              <h4 className="text-xl font-bold mb-3">
                {project.title}
              </h4>

              <p className="text-slate-300 mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-2 rounded-full bg-slate-700 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;
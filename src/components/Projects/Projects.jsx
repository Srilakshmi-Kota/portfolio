function Projects() {
  const projects = [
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
     
    },
    {
      title: "Sentiment Analysis",
      description:
        "Deep learning-based system for analyzing text sentiment and classifying it into different sentiment categories.",
      tech: ["Python", "TensorFlow", "NLP"],
      teamProject: true,
    },
    {
      title: "Video Description Generator",
      description:
        "AI-powered system that analyzes videos using key-frame extraction, YOLO object detection, and BLIP image captioning to generate concise, event-based video descriptions.",
      tech: ["Python", "YOLO", "BLIP", "Computer Vision"],
      teamProject: true,
    },
    {
      title: "PYQP – Previous Year Question Papers",
      description:
        "Web-based academic resource platform that enables students to upload, access, and share previous year question papers, study notes, and solutions in an organized manner.",
      tech: ["Web Development"],
      teamProject: true,
    },
    {
      title: "Automatic Street Light & Tollgate",
      description:
        "Automation-based system that combines automatic street-light control with tollgate access management using vehicle detection to improve energy efficiency and streamline vehicle movement.",
      tech: ["Embedded Systems", "Automation"],
      teamProject: true,
    },
    {
      title: "Automatic Waste Segregation",
      description:
        "Automated waste-management system designed to identify and separate wet and dry waste, supporting more efficient waste handling and segregation.",
      tech: ["Embedded Systems", "Automation"],
      teamProject: true,
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 bg-slate-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <h2 className="text-4xl font-bold text-center mb-16">
          Projects
        </h2>

        <div className="space-y-8">

          {projects.map((project, index) => (
            <div
              key={project.title}
              className="bg-slate-800 rounded-2xl p-8 border border-slate-700
              hover:border-cyan-400
              hover:-translate-y-2
              hover:shadow-[0_0_25px_rgba(6,182,212,0.20)]
              transition-all duration-300"
            >

              {/* Project Header */}
              <div className="flex flex-wrap items-center gap-3 mb-4">

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                {index < 2 && (
                  <span className="px-3 py-1 text-xs rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                    Featured
                  </span>
                )}

                {project.teamProject && (
                  <span className="px-3 py-1 text-xs rounded-full bg-slate-700 text-slate-300 border border-slate-600">
                    Team Project
                  </span>
                )}

              </div>

              {/* Description */}
              <p className="text-slate-300 leading-7 mb-6 max-w-4xl">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-3 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-slate-700
                    border border-slate-600
                    text-sm text-slate-200
                    hover:border-cyan-400
                    hover:text-cyan-400
                    transition-all duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              {(project.github || project.demo) && (
                <div className="flex gap-4">

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 rounded-lg bg-cyan-500
                      hover:bg-cyan-400
                      transition-all duration-300 font-medium"
                    >
                      GitHub
                    </a>
                  )}

                  {project.demo && project.demo !== "#" && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 rounded-lg border border-cyan-400
                      hover:bg-cyan-500
                      transition-all duration-300 font-medium"
                    >
                      Live Demo
                    </a>
                  )}

                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;
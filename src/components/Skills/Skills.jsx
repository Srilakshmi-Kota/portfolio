function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Java", "Python", "JavaScript"],
    },
    {
      title: "Backend Development",
      skills: ["Spring Boot", "REST APIs", "Hibernate", "Node.js", "Express.js"],
    },
    {
      title: "Frontend Development",
      skills: ["React", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      title: "Databases",
      skills: ["MySQL", "MongoDB"],
    },
    {
      title: "AI & Machine Learning",
      skills: ["TensorFlow", "NLP", "Computer Vision", "YOLO", "BLIP"],
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "Vercel", "VS Code"],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800
              hover:border-cyan-400
              hover:-translate-y-1
              transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-5 text-cyan-400">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-lg bg-slate-800
                    text-slate-200 text-sm border border-slate-700"
                  >
                    {skill}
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

export default Skills;
function Skills() {
  const skillCategories = [
    {
      title: "💻 Programming Languages",
      skills: ["Java", "Python", "JavaScript"],
    },
    {
      title: "⚙️ Backend Development",
      skills: ["Spring Boot", "REST APIs", "Hibernate"],
    },
    {
      title: "🎨 Frontend Development",
      skills: ["React", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      title: "🗄️ Databases",
      skills: ["MySQL", "MongoDB"],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-cyan-400 transition-all duration-300 hover:-translate-y-2"
            >
              <h3 className="text-2xl font-semibold text-cyan-400 mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-4">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-5 py-2 rounded-full bg-slate-800 border border-slate-700 hover:bg-cyan-500 hover:border-cyan-500 hover:text-white transition-all duration-300 cursor-default"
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
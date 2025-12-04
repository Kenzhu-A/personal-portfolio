// Enhanced Skills Component with progress bars and icons
function Skills({ id }) {
  const skillsData = [
    {
      category: "Frontend Development",
      color: "from-blue-500 to-cyan-500",
      icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
      skills: [
        { name: "React", level: 90, icon: "⚛️" },
        { name: "JavaScript/TypeScript", level: 85, icon: "💛" },
        { name: "Tailwind CSS", level: 88, icon: "🎨" },
        { name: "Vite", level: 82, icon: "⚡" }
      ]
    },
    {
      category: "Backend Development",
      color: "from-green-500 to-emerald-500",
      icon: "M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01",
      skills: [
        { name: "Node.js", level: 87, icon: "🟢" },
        { name: "Express", level: 85, icon: "🚂" },
        { name: "MongoDB", level: 80, icon: "🍃" },
        { name: "REST APIs", level: 88, icon: "🔌" }
      ]
    },
    {
      category: "Mobile & AI",
      color: "from-purple-500 to-pink-500",
      icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
      skills: [
        { name: "React Native", level: 75, icon: "📱" },
        { name: "Python", level: 82, icon: "🐍" },
        { name: "Computer Vision", level: 70, icon: "👁️" },
        { name: "Machine Learning", level: 72, icon: "🤖" }
      ]
    },
    {
      category: "Tools & Workflow",
      color: "from-orange-500 to-red-500",
      icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
      skills: [
        { name: "Git & GitHub", level: 90, icon: "🔀" },
        { name: "VS Code", level: 92, icon: "💻" },
        { name: "Agile/Scrum", level: 78, icon: "🏃" },
        { name: "Docker", level: 68, icon: "🐳" }
      ]
    }
  ];

  return (
    <section id={id} className="py-20 lg:py-32 px-4 lg:px-0">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary mb-3">
            Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & Technologies
          </h2>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            A comprehensive toolkit honed through academic projects and hands-on development.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillsData.map((category, catIndex) => (
            <div 
              key={category.category}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
              style={{ animationDelay: `${catIndex * 150}ms` }}
            >
              {/* Gradient header */}
              <div className={`h-1 bg-linear-to-r ${category.color}`} />
              
              <div className="card-body p-6">
                {/* Category header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-xl bg-linear-to-br ${category.color} text-white shadow-lg`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={category.icon} />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold">{category.category}</h3>
                </div>

                {/* Skills list */}
                <div className="space-y-5">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{skill.icon}</span>
                          <span className="font-medium group-hover:text-primary transition-colors">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-base-content/60">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Progress bar */}
                      <div className="relative h-2 bg-base-200 rounded-full overflow-hidden">
                        <div 
                          className={`absolute h-full bg-linear-to-r ${category.color} rounded-full transition-all duration-1000 ease-out`}
                          style={{ 
                            width: `${skill.level}%`,
                            animation: 'slideIn 1s ease-out'
                          }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Projects Completed", value: "15+", icon: "✅" },
            { label: "Technologies", value: "20+", icon: "⚙️" },
            { label: "Years Learning", value: "3+", icon: "📚" },
            { label: "GitHub Commits", value: "500+", icon: "💻" }
          ].map((stat) => (
            <div key={stat.label} className="stats shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <div className="stat">
                <div className="stat-figure text-4xl">{stat.icon}</div>
                <div className="stat-value text-primary">{stat.value}</div>
                <div className="stat-title">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            width: 0;
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}

export default Skills;
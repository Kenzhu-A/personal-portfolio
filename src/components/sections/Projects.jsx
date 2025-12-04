import SectionWrapper from "../layout/SectionWrapper";
import { projects } from "../../data/projects";

function Projects({ id }) {
  const projects = [
    {
      title: "Student Management System",
      description: "Fullstack web app for managing students, grades, subjects, schedules, and disciplinary records with real-time updates.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      link: "https://your-sms-demo-link.com",
      repo: "https://github.com/your-username/student-management-system",
      color: "from-blue-500 to-cyan-500",
      icon: "M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
    },
    {
      title: "Second Vision",
      description: "Assistive system for visually-impaired users using object detection, depth estimation, and IoT hardware integration.",
      tech: ["Python", "Computer Vision", "IoT", "React Native"],
      link: "",
      repo: "",
      color: "from-purple-500 to-pink-500",
      icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
    },
    {
      title: "AI Task Manager",
      description: "Smart productivity app with AI-powered task prioritization, deadline predictions, and automated scheduling assistance.",
      tech: ["Next.js", "TailwindCSS", "OpenAI", "PostgreSQL"],
      link: "",
      repo: "",
      color: "from-green-500 to-emerald-500",
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
    },
    {
      title: "E-Commerce Platform",
      description: "Modern online shopping platform with payment integration, inventory management, and real-time order tracking.",
      tech: ["React", "Stripe", "Firebase", "Redux"],
      link: "",
      repo: "",
      color: "from-orange-500 to-red-500",
      icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
    }
  ];

  return (
    <section id={id} className="py-20 lg:py-32 px-4 lg:px-0 bg-base-200/50">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary mb-3">
            Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Things I've Built
          </h2>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            A collection of projects showcasing my skills in web development, mobile apps, and AI integration.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="group card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient header */}
              <div className={`h-2 bg-linear-to-r ${project.color}`} />
              
              <div className="card-body">
                {/* Icon and title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-xl bg-linear-to-br ${project.color} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={project.icon} />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="card-title text-2xl mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-base-content/70 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech} 
                      className="badge badge-outline badge-lg gap-2 hover:badge-primary transition-colors"
                    >
                      <span className="w-2 h-2 rounded-full bg-current" />
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="card-actions justify-end">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary gap-2 hover:scale-105 transition-transform"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      Live Demo
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline gap-2 hover:scale-105 transition-transform"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      View Code
                    </a>
                  )}
                  {!project.link && !project.repo && (
                    <span className="badge badge-ghost badge-lg">
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View more */}
        <div className="text-center mt-12">
          <a href="https://github.com/your-username" target="_blank" rel="noreferrer" className="btn btn-outline btn-lg gap-2 hover:scale-105 transition-transform">
            View All Projects on GitHub
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
import SectionWrapper from "../layout/SectionWrapper";
import { projects } from "../../data/projects";

function Projects({ id }) {
  return (
    <SectionWrapper id={id} title="Projects" eyebrow="Things I’ve built">
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div key={project.title} className="card bg-base-200 shadow-md">
            <div className="card-body">
              <h3 className="card-title">{project.title}</h3>
              <p className="text-sm text-base-content/80">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 my-2">
                {project.tech.map((t) => (
                  <span key={t} className="badge badge-outline">
                    {t}
                  </span>
                ))}
              </div>
              <div className="card-actions justify-end">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-sm btn-primary"
                  >
                    Live demo
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-sm btn-outline"
                  >
                    Code
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Projects;

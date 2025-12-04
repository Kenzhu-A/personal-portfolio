import SectionWrapper from "../layout/SectionWrapper";
import { experience } from "../../data/experience";

function Experience({ id }) {
  return (
    <SectionWrapper id={id} title="Experience" eyebrow="What I’ve done">
      <div className="timeline timeline-vertical">
        {experience.map((item, idx) => (
          <div key={item.role} className="timeline-item">
            <div className="timeline-middle">
              <div className="badge badge-primary">{idx + 1}</div>
            </div>
            <div className="timeline-start md:text-end mb-4 md:mb-0">
              <time className="font-semibold">{item.period}</time>
            </div>
            <div className="timeline-end">
              <div className="card bg-base-200 shadow-sm">
                <div className="card-body">
                  <h3 className="card-title text-base">
                    {item.role} · {item.company}
                  </h3>
                  <p className="text-sm text-base-content/80">
                    {item.description}
                  </p>
                  <ul className="list-disc list-inside text-sm mt-2 space-y-1">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            {idx < experience.length - 1 && <hr />}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Experience;

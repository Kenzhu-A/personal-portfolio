import SectionWrapper from "../layout/SectionWrapper";
import { skills } from "../../data/skills";

function Skills({ id }) {
  return (
    <SectionWrapper id={id} title="Skills" eyebrow="What I use">
      <div className="grid md:grid-cols-3 gap-6">
        {skills.map((group) => (
          <div key={group.category} className="card bg-base-200 shadow-sm">
            <div className="card-body">
              <h3 className="card-title text-lg mb-2">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="badge badge-outline">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Skills;

import SectionWrapper from "../layout/SectionWrapper";
import SocialLinks from "../ui/SocialLinks";
import profileImg from "../../assets/profile.jpg";

function Hero({ id }) {
  return (
    <section
      id={id}
      className="min-h-[70vh] flex items-center px-4 lg:px-0 bg-base-200"
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center py-16">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.25em] text-primary">
            Web • Mobile • AI
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi, I’m <span className="text-primary">Your Name</span>.
            <br />
            I build modern, human-centered software.
          </h1>
          <p className="text-base-content/80">
            I’m a developer focused on creating responsive web apps, scalable
            backends, and practical AI-powered tools.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              View projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact me
            </a>
          </div>

          <SocialLinks />
        </div>

        <div className="flex justify-center">
          <div className="avatar">
            <div className="w-48 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
              <img src={profileImg} alt="Profile" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

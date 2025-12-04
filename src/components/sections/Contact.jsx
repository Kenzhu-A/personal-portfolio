import SectionWrapper from "../layout/SectionWrapper";

function Contact({ id }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");

    const mailto = `mailto:you@example.com?subject=Portfolio%20Contact%20from%20${encodeURIComponent(
      name
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailto;
  };

  return (
    <SectionWrapper id={id} title="Contact" eyebrow="Let’s work together">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-3">
          <p>
            Have a project, internship, or opportunity you’d like to discuss?{" "}
            Feel free to reach out. I’m open to web, mobile, and AI-related
            roles or collaborations.
          </p>
          <p className="text-sm text-base-content/80">
            You can also email me directly at{" "}
            <a href="mailto:you@example.com" className="link link-primary">
              you@example.com
            </a>
            .
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card bg-base-200 shadow-md">
          <div className="card-body space-y-3">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input
                name="name"
                type="text"
                required
                className="input input-bordered"
                placeholder="Your name"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                name="email"
                type="email"
                required
                className="input input-bordered"
                placeholder="you@example.com"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Message</span>
              </label>
              <textarea
                name="message"
                rows={4}
                required
                className="textarea textarea-bordered"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <div className="card-actions justify-end">
              <button type="submit" className="btn btn-primary">
                Send message
              </button>
            </div>
          </div>
        </form>
      </div>
    </SectionWrapper>
  );
}

export default Contact;

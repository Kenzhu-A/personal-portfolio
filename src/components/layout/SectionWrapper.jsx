function SectionWrapper({ id, title, eyebrow, children }) {
  return (
    <section id={id} className="py-16 lg:py-24 px-4 lg:px-0">
      <div className="max-w-5xl mx-auto">
        {eyebrow && (
          <p className="text-sm uppercase tracking-[0.25em] text-primary mb-2">
            {eyebrow}
          </p>
        )}
        <h2 className="text-3xl md:text-4xl font-bold mb-8">{title}</h2>
        <div className="space-y-6">{children}</div>
      </div>
    </section>
  );
}

export default SectionWrapper;

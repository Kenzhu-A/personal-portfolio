function SocialLinks() {
  const social = [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" },
    { label: "Email", href: "mailto:you@example.com" },
  ];

  return (
    <div className="flex gap-3">
      {social.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          className="btn btn-ghost btn-xs md:btn-sm"
        >
          {s.label}
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;

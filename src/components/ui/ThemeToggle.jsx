const THEMES = [
  { value: "cupcake", label: "Light" },
  { value: "business", label: "Dark" },
];

function ThemeToggle({ theme, onChange }) {
  return (
    <div className="form-control">
      <div className="input-group">
        <select
          className="select select-bordered select-sm"
          value={theme}
          onChange={(e) => onChange(e.target.value)}
        >
          {THEMES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default ThemeToggle;

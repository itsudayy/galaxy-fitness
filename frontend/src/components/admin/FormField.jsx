const inputClass =
  "w-full rounded-lg border border-border bg-ink px-3 py-2 text-sm outline-none focus:border-primary";

export default function FormField({ field, value, onChange }) {
  const { key, label, type, options, required, min, max, step, placeholder } = field;

  if (type === "checkbox") {
    return (
      <label className="flex items-center gap-2 text-sm py-2">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(key, e.target.checked)}
        />
        {label}
      </label>
    );
  }

  if (type === "textarea") {
    return (
      <div>
        <label className="block text-xs text-text-muted mb-1">{label}</label>
        <textarea
          value={value ?? ""}
          required={required}
          placeholder={placeholder}
          onChange={(e) => onChange(key, e.target.value)}
          className={inputClass}
          rows={3}
        />
      </div>
    );
  }

  if (type === "select") {
    return (
      <div>
        <label className="block text-xs text-text-muted mb-1">{label}</label>
        <select
          value={value ?? ""}
          required={required}
          onChange={(e) => onChange(key, e.target.value)}
          className={inputClass}
        >
          <option value="" disabled>
            Select...
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (type === "multiselect") {
    const selected = Array.isArray(value) ? value : [];
    function toggle(optValue) {
      onChange(
        key,
        selected.includes(optValue)
          ? selected.filter((v) => v !== optValue)
          : [...selected, optValue]
      );
    }
    return (
      <div>
        <label className="block text-xs text-text-muted mb-1">{label}</label>
        <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-border bg-ink p-3">
          {options.map((opt) => (
            <label key={opt.value} className="flex items-center gap-1.5 text-xs">
              <input
                type="checkbox"
                checked={selected.includes(opt.value)}
                onChange={() => toggle(opt.value)}
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>
    );
  }

  if (type === "tags") {
    const text = Array.isArray(value) ? value.join(", ") : "";
    return (
      <div>
        <label className="block text-xs text-text-muted mb-1">{label} (comma-separated)</label>
        <input
          type="text"
          value={text}
          placeholder={placeholder}
          onChange={(e) =>
            onChange(
              key,
              e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
            )
          }
          className={inputClass}
        />
      </div>
    );
  }

  // text / number
  return (
    <div>
      <label className="block text-xs text-text-muted mb-1">{label}</label>
      <input
        type={type}
        value={value ?? ""}
        required={required}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        onChange={(e) =>
          onChange(key, type === "number" ? e.target.valueAsNumber : e.target.value)
        }
        className={inputClass}
      />
    </div>
  );
}

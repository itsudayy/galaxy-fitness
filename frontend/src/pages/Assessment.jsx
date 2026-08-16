import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { getBmiRecommendation } from "../services/membershipService";
import { featureLabel } from "../utils/featureLabels";
import Button from "../components/ui/Button";

const GOALS = [
  { value: "lose_weight", label: "Lose Weight" },
  { value: "build_muscle", label: "Build Muscle" },
  { value: "improve_endurance", label: "Improve Endurance" },
  { value: "general_fitness", label: "General Fitness" },
];

const LEVELS = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const CATEGORY_COLOR = {
  underweight: "text-accent",
  normal: "text-primary",
  overweight: "text-accent",
  obese: "text-primary",
};

export default function Assessment() {
  const [form, setForm] = useState({
    age: "",
    heightCm: "",
    weightKg: "",
    fitnessGoal: "general_fitness",
    fitnessLevel: "beginner",
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    setResult(null);
    try {
      const data = await getBmiRecommendation({
        age: Number(form.age),
        heightCm: Number(form.heightCm),
        weightKg: Number(form.weightKg),
        fitnessGoal: form.fitnessGoal,
        fitnessLevel: form.fitnessLevel,
      });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <div className="text-center mb-12">
        <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
          FREE FITNESS ASSESSMENT
        </p>
        <h1 className="font-display text-5xl md:text-6xl">FIND YOUR FIT.</h1>
        <p className="mt-4 text-text-muted max-w-xl mx-auto">
          This is completely optional — you can browse and purchase any plan or package without
          it. Answer a few questions and we'll suggest a package that fits. It's a helpful
          starting point, not a medical diagnosis.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2 rounded-xl border border-border bg-surface p-8">
        <div>
          <label className="block text-sm text-text-muted mb-1">Age</label>
          <input
            type="number"
            required
            min={10}
            max={100}
            value={form.age}
            onChange={(e) => update("age", e.target.value)}
            className="w-full rounded-lg border border-border bg-ink px-4 py-3 outline-none focus:border-primary"
            placeholder="28"
          />
        </div>
        <div>
          <label className="block text-sm text-text-muted mb-1">Height (cm)</label>
          <input
            type="number"
            required
            min={100}
            max={250}
            value={form.heightCm}
            onChange={(e) => update("heightCm", e.target.value)}
            className="w-full rounded-lg border border-border bg-ink px-4 py-3 outline-none focus:border-primary"
            placeholder="175"
          />
        </div>
        <div>
          <label className="block text-sm text-text-muted mb-1">Weight (kg)</label>
          <input
            type="number"
            required
            min={20}
            max={300}
            value={form.weightKg}
            onChange={(e) => update("weightKg", e.target.value)}
            className="w-full rounded-lg border border-border bg-ink px-4 py-3 outline-none focus:border-primary"
            placeholder="70"
          />
        </div>
        <div>
          <label className="block text-sm text-text-muted mb-1">Fitness Level</label>
          <select
            value={form.fitnessLevel}
            onChange={(e) => update("fitnessLevel", e.target.value)}
            className="w-full rounded-lg border border-border bg-ink px-4 py-3 outline-none focus:border-primary"
          >
            {LEVELS.map((l) => (
              <option key={l.value} value={l.value}>
                {l.label}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm text-text-muted mb-1">Fitness Goal</label>
          <select
            value={form.fitnessGoal}
            onChange={(e) => update("fitnessGoal", e.target.value)}
            className="w-full rounded-lg border border-border bg-ink px-4 py-3 outline-none focus:border-primary"
          >
            {GOALS.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>
        </div>

        {error && <p className="sm:col-span-2 text-sm text-primary">{error}</p>}

        <Button type="submit" className="sm:col-span-2" disabled={submitting}>
          {submitting ? "Calculating..." : "Get My Recommendation"}
        </Button>
      </form>

      {result && (
        <div className="mt-10 rounded-xl border border-border bg-surface p-8">
          <div className="flex flex-wrap items-baseline gap-4 mb-4">
            <p className="font-display text-5xl">{result.bmi}</p>
            <p className={`font-semibold uppercase tracking-wide ${CATEGORY_COLOR[result.bmiCategory]}`}>
              {result.bmiCategory}
            </p>
          </div>

          <p className="text-text-muted leading-relaxed">{result.reason}</p>
          <p className="mt-3 text-xs text-text-muted italic">{result.disclaimer}</p>

          {result.recommendedPackage && (
            <div className="mt-6 rounded-lg border border-primary/40 bg-ink p-6">
              <p className="text-xs text-primary font-semibold tracking-wide mb-1">
                RECOMMENDED PACKAGE
              </p>
              <h3 className="font-display text-2xl">{result.recommendedPackage.name}</h3>
              <ul className="mt-3 space-y-1.5">
                {result.recommendedPackage.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-text-muted">
                    <Check size={14} className="text-primary shrink-0" />
                    {featureLabel(f)}
                  </li>
                ))}
              </ul>
              <Button as={Link} to="/membership#packages" variant="outline" className="mt-5 w-fit">
                View This Package
              </Button>
            </div>
          )}

          <p className="mt-6 text-sm text-text-muted">
            Prefer to choose yourself?{" "}
            <Link to="/membership" className="text-primary hover:underline">
              Browse all plans and packages
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}

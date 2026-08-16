const SECTIONS = [
  {
    title: "1. What We Collect",
    text: "We collect the information you provide when creating an account (name, email), taking a fitness assessment (age, height, weight, goals), and using our services (membership, class, and course activity).",
  },
  {
    title: "2. How We Use It",
    text: "Your information is used to run your account, personalize package recommendations, process payments, and show you your own membership, trainer, class, and course history on your dashboard.",
  },
  {
    title: "3. Payment Data",
    text: "Card details are never stored or handled by Galaxy Fitness directly — payments are processed by our payment provider, and we only retain the resulting transaction record.",
  },
  {
    title: "4. Sharing",
    text: "We do not sell member data. Information is only shared with the trainers or staff directly involved in delivering the service you requested (e.g. a trainer you've hired).",
  },
  {
    title: "5. Your Choices",
    text: "You can review or update your profile information at any time from your dashboard, or contact us to request account deletion.",
  },
];

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">LEGAL</p>
      <h1 className="font-display text-5xl mb-2">PRIVACY POLICY.</h1>
      <p className="text-text-muted mb-12">Last updated August 2026</p>

      <div className="space-y-8">
        {SECTIONS.map((s) => (
          <div key={s.title}>
            <h2 className="font-display text-xl tracking-wide mb-2">{s.title}</h2>
            <p className="text-sm text-text-muted leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

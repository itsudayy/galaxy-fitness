const SECTIONS = [
  {
    title: "1. Membership",
    text: "Memberships and packages purchased through Galaxy Fitness grant access to the facilities, classes, and services described at the time of purchase. Membership terms, pricing, and included features are as shown on the Membership page at checkout.",
  },
  {
    title: "2. Bookings & Enrollment",
    text: "Class and course enrollment is available on a first-come basis. Galaxy Fitness reserves the right to adjust schedules, coaches, or capacity with reasonable notice.",
  },
  {
    title: "3. Trainer Requests",
    text: "Personal trainer requests are subject to trainer availability and acceptance. Submitting a request does not guarantee a trainer will accept it.",
  },
  {
    title: "4. Payments",
    text: "All payments are processed securely through our payment provider. Prices are computed and verified server-side at the time of purchase to prevent tampering.",
  },
  {
    title: "5. Conduct",
    text: "Members are expected to treat staff, trainers, and other members with respect, and to follow posted facility rules and equipment guidelines at all times.",
  },
  {
    title: "6. Changes",
    text: "These terms may be updated from time to time. Continued use of Galaxy Fitness services after changes are posted constitutes acceptance of the updated terms.",
  },
];

export default function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">LEGAL</p>
      <h1 className="font-display text-5xl mb-2">TERMS OF SERVICE.</h1>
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

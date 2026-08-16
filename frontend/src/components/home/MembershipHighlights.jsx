import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchPlans } from "../../services/membershipService";
import Button from "../ui/Button";

export default function MembershipHighlights() {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    fetchPlans()
      .then(setPlans)
      .catch(() => setPlans([]));
  }, []);

  if (plans.length === 0) return null;

  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">MEMBERSHIPS</p>
            <h2 className="font-display text-4xl md:text-5xl">PICK YOUR ACCESS.</h2>
          </div>
          <Link to="/membership" className="text-sm text-primary hover:underline">
            View all plans →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan._id}
              className={`rounded-xl border p-6 flex flex-col ${
                plan.featured ? "border-primary bg-ink" : "border-border bg-ink/40"
              }`}
            >
              {plan.featured && (
                <span className="text-xs font-semibold text-primary mb-2">MOST POPULAR</span>
              )}
              <h3 className="font-display text-2xl">{plan.name}</h3>
              <p className="text-text-muted text-sm mt-1">{plan.tagline}</p>
              <p className="mt-6 font-display text-4xl">
                ${plan.price}
                <span className="text-base text-text-muted">
                  {" "}
                  /{plan.durationMonths === 1 ? "mo" : `${plan.durationMonths}mo`}
                </span>
              </p>
              <Button
                as={Link}
                to="/membership"
                variant={plan.featured ? "primary" : "outline"}
                className="mt-6 w-full"
              >
                Choose Plan
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

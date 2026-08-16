import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { fetchPlans, fetchPackages } from "../services/membershipService";
import { startCheckout } from "../services/checkoutService";
import { useAuth } from "../context/AuthContext";
import { featureLabel } from "../utils/featureLabels";
import Button from "../components/ui/Button";
import ImageWithFallback from "../components/ui/ImageWithFallback";

export default function Membership() {
  const { firebaseUser } = useAuth();
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [packages, setPackages] = useState([]);
  const [status, setStatus] = useState("loading");
  const [checkoutError, setCheckoutError] = useState("");
  const [pendingId, setPendingId] = useState(null);

  async function handleSelect(refType, refId) {
    setCheckoutError("");
    if (!firebaseUser) {
      navigate("/login", { state: { from: "/membership" } });
      return;
    }
    setPendingId(refId);
    try {
      const { url } = await startCheckout(refType, refId);
      window.location.href = url;
    } catch (err) {
      setCheckoutError(
        err.response?.data?.message || "Couldn't start checkout. Please try again."
      );
      setPendingId(null);
    }
  }

  useEffect(() => {
    Promise.all([fetchPlans(), fetchPackages()])
      .then(([plansData, packagesData]) => {
        setPlans(plansData);
        setPackages(packagesData);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">MEMBERSHIPS</p>
        <h1 className="font-display text-5xl md:text-6xl">PICK YOUR ACCESS.</h1>
        <p className="mt-4 text-text-muted">
          Not sure what fits?{" "}
          <Link to="/assessment" className="text-primary hover:underline">
            Take the free fitness assessment
          </Link>{" "}
          — totally optional.
        </p>
      </div>

      {status === "loading" && (
        <p className="text-center text-text-muted">Loading plans...</p>
      )}
      {status === "error" && (
        <p className="text-center text-primary">Couldn't load plans. Please try again.</p>
      )}

      {checkoutError && (
        <p className="mb-6 text-center text-primary">{checkoutError}</p>
      )}

      {status === "ready" && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <div
                key={plan._id}
                className={`rounded-xl border p-6 flex flex-col ${
                  plan.featured ? "border-primary bg-surface" : "border-border bg-surface/40"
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
                    / {plan.durationMonths === 1 ? "mo" : `${plan.durationMonths}mo`}
                  </span>
                </p>
                <p className="mt-2 text-xs text-text-muted">
                  {plan.includesClasses ? "Includes group classes" : "Equipment access only"}
                </p>
                <Button
                  variant={plan.featured ? "primary" : "outline"}
                  className="mt-6 w-full"
                  disabled={pendingId === plan._id}
                  onClick={() => handleSelect("plan", plan._id)}
                >
                  {pendingId === plan._id ? "Starting..." : "Select Plan"}
                </Button>
              </div>
            ))}
          </div>

          <div id="packages" className="mt-24">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-primary font-semibold tracking-[0.2em] text-sm mb-3">
                PREMIUM PACKAGES
              </p>
              <h2 className="font-display text-4xl md:text-5xl">GO BEYOND ACCESS.</h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {packages.map((pkg) => (
                <div
                  key={pkg._id}
                  className="rounded-xl overflow-hidden border border-border bg-surface group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={pkg.image}
                      alt={pkg.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl">{pkg.name}</h3>
                    <p className="text-sm text-text-muted mt-1">{pkg.description}</p>
                    <p className="mt-4 font-display text-3xl">
                      ${pkg.price}
                      <span className="text-sm text-text-muted"> /mo</span>
                    </p>
                    <ul className="mt-4 space-y-2">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-text-muted">
                          <Check size={16} className="text-primary shrink-0" />
                          {featureLabel(f)}
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant="outline"
                      className="mt-6 w-full"
                      disabled={pendingId === pkg._id}
                      onClick={() => handleSelect("package", pkg._id)}
                    >
                      {pendingId === pkg._id ? "Starting..." : "Select Package"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

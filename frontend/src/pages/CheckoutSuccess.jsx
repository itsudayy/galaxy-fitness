import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2 } from "lucide-react";
import { verifyCheckout } from "../services/checkoutService";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";

export default function CheckoutSuccess() {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");
  const { refreshProfile } = useAuth();
  const [state, setState] = useState("verifying"); // verifying | success | pending | error
  const [membership, setMembership] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!sessionId) {
      setState("error");
      setMessage("No checkout session was provided.");
      return;
    }

    let cancelled = false;
    let attempts = 0;

    async function poll() {
      try {
        const data = await verifyCheckout(sessionId);
        if (cancelled) return;

        if (data.paid && data.membership) {
          setMembership(data.membership);
          setState("success");
          refreshProfile?.();
          return;
        }

        // Payment not yet reflected — retry a few times (webhook may be in flight)
        if (attempts < 5) {
          attempts += 1;
          setTimeout(poll, 1500);
        } else {
          setState("pending");
        }
      } catch (err) {
        if (cancelled) return;
        setState("error");
        setMessage(err.response?.data?.message || "We couldn't verify your payment.");
      }
    }

    poll();
    return () => {
      cancelled = true;
    };
  }, [sessionId, refreshProfile]);

  return (
    <div className="mx-auto max-w-lg px-6 py-28 text-center">
      {state === "verifying" && (
        <>
          <Loader2 className="mx-auto animate-spin text-primary" size={40} />
          <p className="mt-4 text-text-muted">Confirming your payment...</p>
        </>
      )}

      {state === "success" && (
        <>
          <CheckCircle2 className="mx-auto text-primary" size={56} />
          <h1 className="font-display text-4xl mt-4">YOU'RE IN.</h1>
          <p className="mt-3 text-text-muted">
            Your <span className="text-text font-semibold">{membership.name}</span>{" "}
            {membership.refType === "package" ? "package" : "membership"} is active
            {membership.endDate
              ? ` through ${new Date(membership.endDate).toLocaleDateString()}`
              : ""}
            .
          </p>
          <div className="mt-8 flex gap-3 justify-center">
            <Button as={Link} to="/dashboard">
              Go to Dashboard
            </Button>
            <Button as={Link} to="/membership" variant="outline">
              Browse More
            </Button>
          </div>
        </>
      )}

      {state === "pending" && (
        <>
          <Loader2 className="mx-auto text-accent" size={40} />
          <h1 className="font-display text-3xl mt-4">PAYMENT RECEIVED</h1>
          <p className="mt-3 text-text-muted">
            We're still finalizing your membership. It'll appear on your dashboard shortly.
          </p>
          <Button as={Link} to="/dashboard" className="mt-8">
            Go to Dashboard
          </Button>
        </>
      )}

      {state === "error" && (
        <>
          <h1 className="font-display text-3xl">SOMETHING WENT WRONG</h1>
          <p className="mt-3 text-text-muted">{message}</p>
          <Button as={Link} to="/membership" className="mt-8">
            Back to Memberships
          </Button>
        </>
      )}
    </div>
  );
}

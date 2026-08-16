import { Clock, X } from "lucide-react";
import Button from "./Button";

// Shared inert-action modal for anything wired to a payment flow that
// doesn't exist yet (paid class enrollment, cart checkout).
export default function ComingSoonModal({ open, onClose, title = "Payment Coming Soon" }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4">
      <div className="relative w-full max-w-sm rounded-xl border border-border bg-surface p-6 text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-text-muted hover:text-text"
          aria-label="Close"
        >
          <X size={18} />
        </button>
        <Clock className="mx-auto text-primary" size={32} />
        <h3 className="font-display text-xl mt-4">{title}</h3>
        <p className="text-sm text-text-muted mt-2">
          Payment processing isn't wired up yet — this is here so the flow is ready once it is.
        </p>
        <Button onClick={onClose} variant="outline" className="mt-6 w-full">
          Got it
        </Button>
      </div>
    </div>
  );
}

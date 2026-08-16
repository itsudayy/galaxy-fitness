import { Link } from "react-router-dom";
import { XCircle } from "lucide-react";
import Button from "../components/ui/Button";

export default function CheckoutCancel() {
  return (
    <div className="mx-auto max-w-lg px-6 py-28 text-center">
      <XCircle className="mx-auto text-text-muted" size={56} />
      <h1 className="font-display text-4xl mt-4">CHECKOUT CANCELLED</h1>
      <p className="mt-3 text-text-muted">
        No charge was made. Your cart is right where you left it whenever you're ready.
      </p>
      <div className="mt-8 flex gap-3 justify-center">
        <Button as={Link} to="/membership">
          Back to Memberships
        </Button>
        <Button as={Link} to="/" variant="outline">
          Home
        </Button>
      </div>
    </div>
  );
}

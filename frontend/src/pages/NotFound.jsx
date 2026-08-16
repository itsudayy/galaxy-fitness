import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-32 text-center">
      <p className="text-primary font-display text-7xl">404</p>
      <h1 className="font-display text-3xl mt-4">PAGE NOT FOUND.</h1>
      <p className="mt-4 text-text-muted">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Button as={Link} to="/" className="mt-8">
        Back to Home
      </Button>
    </div>
  );
}

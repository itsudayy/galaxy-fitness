import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { bootstrapAdmin } from "../../services/adminService";
import { useAuth } from "../../context/AuthContext";
import Button from "../../components/ui/Button";

export default function BootstrapPanel() {
  const { refreshProfile } = useAuth();
  const [secret, setSecret] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await bootstrapAdmin(secret);
      await refreshProfile();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't verify that secret.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm py-28 px-6 text-center">
      <ShieldCheck className="mx-auto text-primary" size={40} />
      <h1 className="font-display text-3xl mt-4">Admin Access</h1>
      <p className="text-text-muted text-sm mt-2">
        Enter the admin bootstrap secret to promote your account. This is a one-time step.
      </p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4 text-left">
        <input
          type="password"
          required
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
          placeholder="Admin secret"
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 outline-none focus:border-primary"
        />
        {error && <p className="text-sm text-primary">{error}</p>}
        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? "Verifying..." : "Unlock Admin"}
        </Button>
      </form>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Users, Clock, CheckCircle2, XCircle, Mail } from "lucide-react";
import { fetchMyTrainees, respondToHireRequest } from "../../services/trainerHireService";
import Button from "../../components/ui/Button";

const STATUS_BADGE = {
  pending: "bg-accent/15 text-accent border-accent/30",
  accepted: "bg-primary/15 text-primary border-primary/30",
  rejected: "bg-border text-text-muted border-border",
};

export default function TrainerDashboard() {
  const [state, setState] = useState({ status: "loading", data: null, error: "" });
  const [respondingId, setRespondingId] = useState(null);

  function load() {
    fetchMyTrainees()
      .then((data) => setState({ status: "ready", data, error: "" }))
      .catch((err) =>
        setState({
          status: "error",
          data: null,
          error: err.response?.data?.message || "Couldn't load your trainer dashboard.",
        })
      );
  }

  useEffect(load, []);

  async function respond(id, status) {
    setRespondingId(id);
    try {
      await respondToHireRequest(id, status);
      load();
    } catch (err) {
      setState((s) => ({ ...s, error: err.response?.data?.message || "Action failed." }));
    } finally {
      setRespondingId(null);
    }
  }

  if (state.status === "loading") {
    return <p className="text-center text-text-muted py-28">Loading...</p>;
  }

  if (state.status === "error") {
    return (
      <div className="mx-auto max-w-lg px-6 py-28 text-center">
        <p className="text-primary">{state.error}</p>
      </div>
    );
  }

  const { requests, activeTraineeCount, trainerProfile } = state.data;
  const pending = requests.filter((r) => r.status === "pending");
  const accepted = requests.filter((r) => r.status === "accepted");
  const rejected = requests.filter((r) => r.status === "rejected");

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-display text-4xl mb-1">
        Welcome, <span className="text-primary">{trainerProfile.name}</span>
      </h1>
      <p className="text-text-muted mb-10">Manage your trainee requests.</p>

      <div className="grid gap-5 sm:grid-cols-3 mb-10">
        <div className="rounded-xl border border-border bg-surface p-6">
          <Users className="text-primary" size={22} />
          <p className="font-display text-3xl mt-3">{activeTraineeCount}</p>
          <p className="text-sm text-text-muted mt-1">Current Trainees</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <Clock className="text-accent" size={22} />
          <p className="font-display text-3xl mt-3">{pending.length}</p>
          <p className="text-sm text-text-muted mt-1">Pending Requests</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <XCircle className="text-text-muted" size={22} />
          <p className="font-display text-3xl mt-3">{rejected.length}</p>
          <p className="text-sm text-text-muted mt-1">Declined</p>
        </div>
      </div>

      {state.error && <p className="text-primary text-sm mb-6">{state.error}</p>}

      <Section title="Pending Requests" icon={Clock}>
        {pending.length === 0 ? (
          <Empty text="No pending requests." />
        ) : (
          pending.map((r) => (
            <Row key={r._id} r={r}>
              <div className="flex gap-2">
                <Button
                  onClick={() => respond(r._id, "accepted")}
                  disabled={respondingId === r._id}
                  className="!py-2 !px-4 text-sm"
                >
                  Accept
                </Button>
                <Button
                  onClick={() => respond(r._id, "rejected")}
                  disabled={respondingId === r._id}
                  variant="outline"
                  className="!py-2 !px-4 text-sm"
                >
                  Reject
                </Button>
              </div>
            </Row>
          ))
        )}
      </Section>

      <Section title="Current Trainees" icon={CheckCircle2}>
        {accepted.length === 0 ? (
          <Empty text="No active trainees yet." />
        ) : (
          accepted.map((r) => <Row key={r._id} r={r} />)
        )}
      </Section>

      <Section title="Declined" icon={XCircle}>
        {rejected.length === 0 ? (
          <Empty text="No declined requests." />
        ) : (
          rejected.map((r) => <Row key={r._id} r={r} />)
        )}
      </Section>
    </div>
  );
}

function Section({ title, icon: Icon, children }) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-2 mb-4">
        <Icon size={18} className="text-primary" />
        <h2 className="font-display text-2xl">{title}</h2>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Empty({ text }) {
  return <p className="text-sm text-text-muted">{text}</p>;
}

function Row({ r, children }) {
  const member = r.memberId;
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-surface p-4">
      <div>
        <p className="font-medium">{member?.name}</p>
        <p className="flex items-center gap-1.5 text-xs text-text-muted mt-0.5">
          <Mail size={12} />
          {member?.email}
        </p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span
          className={`text-[10px] uppercase tracking-widest border rounded-full px-2 py-0.5 ${STATUS_BADGE[r.status]}`}
        >
          {r.status}
        </span>
        {children}
      </div>
    </div>
  );
}

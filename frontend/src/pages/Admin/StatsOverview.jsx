import { useEffect, useState } from "react";
import { Users, UserCog, CreditCard, DollarSign } from "lucide-react";

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <Icon className="text-primary" size={22} />
      <p className="font-display text-3xl mt-3">{value}</p>
      <p className="text-sm text-text-muted mt-1">{label}</p>
    </div>
  );
}

export default function StatsOverview({ fetchStats }) {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStats()
      .then(setStats)
      .catch(() => setError("Couldn't load stats."));
  }, [fetchStats]);

  if (error) return <p className="text-primary text-sm">{error}</p>;
  if (!stats) return <p className="text-text-muted text-sm">Loading...</p>;

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-10">
        <StatCard icon={Users} label="Total Members" value={stats.totalMembers} />
        <StatCard icon={UserCog} label="Active Trainers" value={stats.totalTrainers} />
        <StatCard icon={CreditCard} label="Active Memberships" value={stats.totalActiveMemberships} />
        <StatCard icon={DollarSign} label="Total Revenue" value={`$${stats.totalRevenue}`} />
      </div>

      <div className="rounded-xl border border-border bg-surface p-6">
        <h3 className="font-display text-xl mb-4">Active Plan / Package Distribution</h3>
        {stats.tierDistribution.length === 0 ? (
          <p className="text-sm text-text-muted">No active memberships yet.</p>
        ) : (
          <div className="space-y-3">
            {stats.tierDistribution.map((t) => (
              <div key={`${t.refType}-${t.name}`} className="flex items-center gap-3">
                <span className="text-sm w-40 shrink-0">{t.name}</span>
                <div className="flex-1 h-2 rounded-full bg-ink overflow-hidden">
                  <div
                    className="h-full bg-primary"
                    style={{
                      width: `${(t.count / stats.totalActiveMemberships) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-xs text-text-muted w-16 text-right">
                  {t.count} · {t.refType}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

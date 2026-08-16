import { useEffect, useState } from "react";
import { fetchMembers, updateMemberRole } from "../../services/adminService";
import { useAuth } from "../../context/AuthContext";

// "admin" intentionally excluded — admin can only be granted via the
// bootstrap-secret flow, never through this dropdown.
const ROLES = ["member", "trainer"];

export default function MembersManager() {
  const { profile } = useAuth();
  const [members, setMembers] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [savingId, setSavingId] = useState(null);

  function load() {
    fetchMembers()
      .then(setMembers)
      .catch(() => setError("Couldn't load members."));
  }

  useEffect(load, []);

  async function handleRoleChange(id, role) {
    setSavingId(id);
    setError("");
    setNotice("");
    try {
      const updated = await updateMemberRole(id, role);
      if (updated.trainerProfileCreated) {
        setNotice(
          `${updated.name}'s trainer profile was created as a draft — finish it in the Trainers tab and mark it active to publish.`
        );
      }
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't update role.");
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div>
      <h2 className="font-display text-2xl mb-5">Members</h2>
      {error && <p className="text-primary text-sm mb-4">{error}</p>}
      {notice && <p className="text-accent text-sm mb-4">{notice}</p>}

      {members === null ? (
        <p className="text-text-muted text-sm">Loading...</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface text-left text-text-muted">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Active Membership</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="px-4 py-3 font-medium">Role</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m._id} className="border-t border-border">
                  <td className="px-4 py-3">{m.name}</td>
                  <td className="px-4 py-3 text-text-muted">{m.email}</td>
                  <td className="px-4 py-3 text-text-muted">
                    {m.activeMemberships.length > 0
                      ? m.activeMemberships.map((am) => am.name).join(", ")
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-text-muted">
                    {new Date(m.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={m.role}
                      disabled={savingId === m._id || m._id === profile?._id}
                      onChange={(e) => handleRoleChange(m._id, e.target.value)}
                      className="rounded-lg border border-border bg-ink px-2 py-1.5 text-sm outline-none focus:border-primary disabled:opacity-50"
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

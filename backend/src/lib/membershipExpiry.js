import UserMembership from "../models/UserMembership.js";

// Lazily flips anything past its endDate to "expired". Pass a filter to scope
// it (e.g. { userId }) or call with no args to sweep every user's records —
// used before any admin-facing read so stats/lists never show a stale
// "active" badge on something that's actually lapsed.
export async function expireLapsedMemberships(extraFilter = {}) {
  await UserMembership.updateMany(
    { ...extraFilter, status: "active", endDate: { $lt: new Date() } },
    { $set: { status: "expired" } }
  );
}

import admin from "../lib/firebaseAdmin.js";
import User from "../models/User.js";

export async function syncUser(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
    if (!token) return res.status(401).json({ message: "Missing authorization token" });

    const decoded = await admin.auth().verifyIdToken(token);
    const { name } = req.body;

    let user = await User.findOne({ firebaseUid: decoded.uid });
    if (!user) {
      user = await User.create({
        firebaseUid: decoded.uid,
        email: decoded.email,
        name: name || decoded.name || decoded.email.split("@")[0],
        role: "member",
      });
    } else if (name && name !== user.name) {
      // The signup form's explicit call and the auth-state-change listener's
      // call can race (the listener fires before updateProfile() finishes
      // setting displayName). Treat an explicitly provided name as authoritative
      // whenever it arrives, instead of only setting it at creation time.
      user.name = name;
      await user.save();
    }

    res.json(user);
  } catch (err) {
    next(err);
  }
}

export async function getMe(req, res) {
  await req.user.populate("bmiProfile.recommendedPackage");
  res.json(req.user);
}

// One-time-per-account self-promotion, gated by a server-only shared secret.
// This is the ONLY admin endpoint that trusts a secret instead of a role —
// every subsequent admin action is attributable to this specific signed-in
// account (audit trail), not "whoever has the secret."
export async function bootstrapAdmin(req, res, next) {
  try {
    const providedSecret = req.headers["x-admin-secret"];
    if (!process.env.ADMIN_SECRET || providedSecret !== process.env.ADMIN_SECRET) {
      return res.status(403).json({ message: "Invalid admin secret." });
    }

    if (req.user.role !== "admin") {
      req.user.role = "admin";
      await req.user.save();
    }

    res.json(req.user);
  } catch (err) {
    next(err);
  }
}

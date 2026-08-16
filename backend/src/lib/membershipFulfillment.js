import UserMembership from "../models/UserMembership.js";
import MembershipPlan from "../models/MembershipPlan.js";
import Package from "../models/Package.js";

/**
 * Idempotently create a membership from a PAID Stripe checkout session.
 * Called from BOTH the webhook handler and the success-page verify endpoint,
 * so it must be safe to run more than once for the same session.
 *
 * Security: the price and duration are read from our own DB (via the metadata
 * refId), never from the session amount, so a tampered amount can't change what
 * the user actually receives. The unique index on stripeSessionId is the final
 * guard against duplicate grants under concurrent webhook + verify calls.
 */
export async function fulfillCheckout(session) {
  const existing = await UserMembership.findOne({ stripeSessionId: session.id });
  if (existing) return existing;

  const { userId, refType, refId } = session.metadata || {};
  if (!userId || !refType || !refId) {
    throw new Error("Checkout session is missing required metadata");
  }

  const source =
    refType === "plan"
      ? await MembershipPlan.findById(refId)
      : await Package.findById(refId);
  if (!source) {
    throw new Error(`Referenced ${refType} (${refId}) no longer exists`);
  }

  const startDate = new Date();
  const endDate = new Date(startDate);
  endDate.setMonth(endDate.getMonth() + source.durationMonths);

  try {
    return await UserMembership.create({
      userId,
      refType,
      refId,
      name: source.name,
      price: source.price,
      durationMonths: source.durationMonths,
      startDate,
      endDate,
      status: "active",
      stripeSessionId: session.id,
      stripePaymentIntent:
        typeof session.payment_intent === "string"
          ? session.payment_intent
          : session.payment_intent?.id,
    });
  } catch (err) {
    // Concurrent create (duplicate webhook + verify) — return the winner
    if (err.code === 11000) {
      return UserMembership.findOne({ stripeSessionId: session.id });
    }
    throw err;
  }
}

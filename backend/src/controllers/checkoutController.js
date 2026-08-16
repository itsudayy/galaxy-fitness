import mongoose from "mongoose";
import stripe from "../lib/stripe.js";
import MembershipPlan from "../models/MembershipPlan.js";
import Package from "../models/Package.js";
import { fulfillCheckout } from "../lib/membershipFulfillment.js";

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

export async function createCheckoutSession(req, res, next) {
  try {
    const { refType, refId } = req.body;

    if (!["plan", "package"].includes(refType)) {
      return res.status(400).json({ message: "refType must be 'plan' or 'package'." });
    }
    if (!mongoose.Types.ObjectId.isValid(refId)) {
      return res.status(400).json({ message: "Invalid item id." });
    }

    const source =
      refType === "plan"
        ? await MembershipPlan.findById(refId)
        : await Package.findById(refId);

    if (!source || source.active === false) {
      return res.status(404).json({ message: "That item isn't available." });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `${source.name} ${refType === "package" ? "Package" : "Membership"}`,
            },
            // Price is computed server-side from our DB — never trusted from the client.
            unit_amount: Math.round(source.price * 100),
          },
          quantity: 1,
        },
      ],
      customer_email: req.user.email,
      metadata: {
        userId: req.user._id.toString(),
        refType,
        refId: refId.toString(),
      },
      success_url: `${CLIENT_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${CLIENT_URL}/checkout/cancel`,
    });

    res.json({ url: session.url, sessionId: session.id });
  } catch (err) {
    next(err);
  }
}

export async function verifyCheckoutSession(req, res, next) {
  try {
    const { session_id } = req.query;
    if (!session_id) {
      return res.status(400).json({ message: "Missing session_id." });
    }

    const session = await stripe.checkout.sessions.retrieve(session_id);

    // A session's fulfillment must only ever benefit the user who owns it.
    if (session.metadata?.userId !== req.user._id.toString()) {
      return res.status(403).json({ message: "This checkout session isn't yours." });
    }

    if (session.payment_status !== "paid") {
      return res.json({ status: "pending", paid: false });
    }

    // Independently confirmed paid via Stripe's API — safe to fulfill (idempotent).
    const membership = await fulfillCheckout(session);
    res.json({ status: "complete", paid: true, membership });
  } catch (err) {
    if (err?.type === "StripeInvalidRequestError") {
      return res.status(404).json({ message: "Checkout session not found." });
    }
    next(err);
  }
}

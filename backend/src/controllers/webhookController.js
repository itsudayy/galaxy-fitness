import stripe from "../lib/stripe.js";
import { fulfillCheckout } from "../lib/membershipFulfillment.js";

/**
 * Stripe webhook receiver. Mounted with express.raw() so req.body is the
 * unparsed Buffer — required for signature verification. This is the
 * authoritative fulfillment path in production.
 */
export async function handleStripeWebhook(req, res) {
  const signature = req.headers["stripe-signature"];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error("STRIPE_WEBHOOK_SECRET is not configured");
    return res.status(500).send("Webhook not configured");
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, signature, webhookSecret);
  } catch (err) {
    // Bad/forged signature, or wrong secret — reject.
    return res.status(400).send(`Webhook signature verification failed: ${err.message}`);
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        if (session.payment_status === "paid") {
          await fulfillCheckout(session);
        }
        break;
      }
      default:
        // Unhandled event types are acknowledged so Stripe stops retrying.
        break;
    }
    res.json({ received: true });
  } catch (err) {
    // Return 500 so Stripe retries delivery if fulfillment failed transiently.
    console.error("Webhook fulfillment error:", err.message);
    res.status(500).json({ message: "Fulfillment failed" });
  }
}

import Stripe from "stripe";

let stripeClient = null;

// Lazily construct the client so the app can boot without Stripe keys
// configured — only checkout/webhook endpoints require them.
function getStripe() {
  if (stripeClient) return stripeClient;

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    const err = new Error("Stripe is not configured (STRIPE_SECRET_KEY missing).");
    err.status = 503;
    throw err;
  }

  stripeClient = new Stripe(key, { apiVersion: "2024-06-20" });
  return stripeClient;
}

// Proxy forwards property access (stripe.checkout, stripe.webhooks, ...) to the
// lazily-created client, so existing `import stripe from "../lib/stripe.js"`
// call sites keep working unchanged.
const stripe = new Proxy(
  {},
  {
    get(_target, prop) {
      const client = getStripe();
      const value = client[prop];
      return typeof value === "function" ? value.bind(client) : value;
    },
  }
);

export default stripe;

import express from "express";
import cors from "cors";
import { connectDB } from "./lib/db.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.js";
import membershipRoutes from "./routes/membership.js";
import checkoutRoutes from "./routes/checkout.js";
import webhookRoutes from "./routes/webhook.js";
import trainerRoutes from "./routes/trainers.js";
import trainerHireRoutes from "./routes/trainerHires.js";
import classRoutes from "./routes/classes.js";
import productRoutes from "./routes/products.js";
import courseRoutes from "./routes/courses.js";
import adminRoutes from "./routes/admin.js";

const app = express();

app.use(cors());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Ensure a DB connection for every API route (health above needs none).
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

// Stripe webhook MUST see the raw body for signature verification, so it is
// mounted with express.raw() BEFORE the global express.json() parser below.
app.use("/api/webhooks", express.raw({ type: "application/json" }), webhookRoutes);

// JSON parsing for all other routes.
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/membership", membershipRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/trainers", trainerRoutes);
app.use("/api/trainer-hires", trainerHireRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/products", productRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/admin", adminRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;

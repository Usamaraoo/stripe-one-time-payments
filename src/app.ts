import express from "express";
import { registerRoutes } from "./routes";
import { errorHandler } from "./shared/middleware/error-handler";
import { stripeWebhook } from "./modules/payment/webhook.controller";

const app = express();


app.post(
    "/webhooks/stripe",
    express.raw({ type: "application/json" }),
    stripeWebhook
);
app.use(express.json());



registerRoutes(app);
app.use(errorHandler);

export default app;

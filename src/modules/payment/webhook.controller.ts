import stripe from "./stripe.client";
import { PaymentRepository } from "./payment.repository";
import { Request, Response } from "express";

export const stripeWebhook = async (req: Request, res: Response) => {
  const sig = req.headers["stripe-signature"] as string;
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
    // console.log('webhook', event)

  } catch (err: any) {
    return res.status(400).send(err.message);
  }

  if (event.type !== "checkout.session.completed") {
    return res.json({ received: true });
  }

  const session = event.data.object as any;
  const sessionId = session.id;
  const payment = await PaymentRepository.findByIntentId(sessionId);
  if (!payment) return res.status(404).end();

  await PaymentRepository.markPaid(payment, event.id);

  res.json({ received: true });
};

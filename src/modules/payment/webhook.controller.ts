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
    console.log('webhook', event);
  } catch (err: any) {
    return res.status(400).send(err.message);
  }

  // Handle Payment Intent (custom form)
  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object as any;
    const payment = await PaymentRepository.findByIntentId(paymentIntent.payment_intent);
    if (!payment) {
      console.error("Payment not found for intent:", paymentIntent.payment_intent);
      return res.status(404).end();
    }

    await PaymentRepository.markPaid(payment, event.id);
    return res.json({ received: true });
  }

  // Handle Checkout Session (existing flow)
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;
    const sessionId = session.id;
    const payment = await PaymentRepository.findBySessionId(sessionId);
    
    if (!payment) {
      console.error("Payment not found for session:", sessionId);
      return res.status(404).end();
    }
console.log('payment', payment);
    await PaymentRepository.markPaid(payment, event.id);
    return res.json({ received: true });
  }

  // Ignore other event types
  res.json({ received: true });
};
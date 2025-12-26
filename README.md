# Stripe One-Time Payment Backend (Node.js + Express + MongoDB)


------------------------------------------------------------------------

## Tech Stack

-   Node.js
-   Express
-   TypeScript
-   MongoDB + Mongoose
-   Stripe API

------------------------------------------------------------------------

## Payment Flow (High Level)

1.  Frontend calls backend `/payments/checkout`
2.  Backend creates **Stripe Checkout Session**
3.  User is redirected to Stripe Checkout
4.  User completes payment (or closes browser)
5.  Stripe sends `checkout.session.completed` webhook
6.  Backend verifies webhook signature
7.  Payment status is updated safely in DB (idempotent)

------------------------------------------------------------------------

## Environment Variables

Create a `.env` file:

    PORT=5000
    MONGO_URI=your_mongodb_uri
    STRIPE_SECRET_KEY=sk_test_xxx
    STRIPE_WEBHOOK_SECRET=whsec_xxx
    FRONTEND_URL=http://localhost:3000

------------------------------------------------------------------------

## Project Structure

    src/
     ├─ modules/
     │   └─ payment/
     │       ├─ payment.controller.ts
     │       ├─ payment.service.ts
     │       ├─ payment.repository.ts
     │       ├─ webhook.controller.ts
     │       └─ stripe.client.ts
     ├─ routes/
     ├─ shared/
     ├─ app.ts
     └─ server.ts

------------------------------------------------------------------------

## Checkout Creation

-   Uses **Stripe Checkout**
-   No manual PaymentIntent creation
-   Stripe automatically creates the PaymentIntent

``` ts
stripe.checkout.sessions.create({
  mode: "payment",
  line_items: [...],
  success_url,
  cancel_url
});
```

Stored in DB: - `stripeCheckoutSessionId` - `status: pending`

------------------------------------------------------------------------

## Webhook Handling (Critical)

### Why Webhooks?

-   User can close browser
-   Redirect can fail
-   Webhooks are the **source of truth**

### Endpoint

    POST /webhooks/stripe

Uses **raw body**:

``` ts
app.post(
  "/webhooks/stripe",
  express.raw({ type: "application/json" }),
  stripeWebhook
);
```

------------------------------------------------------------------------

## Webhook Verification

``` ts
stripe.webhooks.constructEvent(
  req.body,
  sig,
  process.env.STRIPE_WEBHOOK_SECRET
);
```

Fails if: - Raw body not used - Secret is wrong - Payload modified

------------------------------------------------------------------------

## Idempotency (Duplicate Webhooks)

Stripe retries webhooks.

Solution: - Store `event.id` in DB - Ignore if already processed

``` ts
if (payment.webhookEventIds.includes(eventId)) return;
```

This prevents: - Double payments - Double DB updates

------------------------------------------------------------------------

## Payment Status Update

Webhook event:

    checkout.session.completed

Extract:

    session.payment_intent

DB update:

    pending → paid

------------------------------------------------------------------------

## Local Webhook Testing

Install Stripe CLI:

    stripe login
    stripe listen --forward-to localhost:5000/webhooks/stripe

Use test card:

    4242 4242 4242 4242

------------------------------------------------------------------------

## Key Takeaways

-   Never trust frontend redirects
-   Always verify webhooks
-   Always handle idempotency
-   Checkout Session is the source of truth
-   PaymentIntent ID comes from webhook, not frontend

------------------------------------------------------------------------

## Status

✅ One-time payments\
✅ Webhooks\
✅ Idempotent updates\
✅ Production-ready structure

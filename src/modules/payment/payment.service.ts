import stripe from "./stripe.client";
import { PaymentRepository } from "./payment.repository";

export const PaymentService = {
    async createCheckout(userId: string, amount: number) {
        // 1. Create Checkout Session ONLY
        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            payment_method_types: ["card"],
            line_items: [
                {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: "Your Product",
                        },
                        unit_amount: amount,
                    },
                    quantity: 1,
                },
            ],
            success_url: `${process.env.FRONTEND_URL}/success`,
            cancel_url: `${process.env.FRONTEND_URL}/cancel`,
            metadata: {
                userId, // 🔑 important
            },
        });

        // 2. Store Checkout Session ID (NOT intent)
        await PaymentRepository.create({
            userId,
            amount,
            stripeCheckoutSessionId: session.id,
            status: "pending",
        });

        return session.url!;
    },
};
import { PaymentModel } from "./payment.model";

export const PaymentRepository = {
    create: (data: any) => PaymentModel.create(data),

    findByIntentId: (paymentIntentId: string) =>
        PaymentModel.findOne({ stripeCheckoutSessionId: paymentIntentId }),

    findBySessionId: (stripeCheckoutSessionId: string) =>
        PaymentModel.findOne({ stripeCheckoutSessionId: stripeCheckoutSessionId }),

    markPaid: async (payment: any, eventId: string) => {
        if (payment.webhookEventIds.includes(eventId)) return payment;

        payment.status = "paid";
        payment.webhookEventIds.push(eventId);
        return payment.save();
    }
};

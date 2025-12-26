import { Request, Response } from "express";
import { PaymentService } from "./payment.service";

export const createCheckout = async (req: Request, res: Response) => {
    const { amount } = req.body;
    const userId = req.user.id;

    if (!amount || amount <= 0) {
        return res.status(400).json({ message: "Invalid amount" });
    }

    const url = await PaymentService.createCheckout(userId, amount);

    res.json({ url });
};

export const createPaymentIntent = async (req: Request, res: Response) => {
    const { amount } = req.body;
    const userId = req.user.id;

    if (!amount || amount <= 0) {
        return res.status(400).json({ message: "Invalid amount" });
    }

    const url = await PaymentService.createPaymentIntent(userId, amount);

    res.json({ url });
};

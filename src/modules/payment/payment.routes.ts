import { Router } from "express";
import { createCheckout } from "./payment.controller";
import { requireAuth } from '../../shared/middleware/authMiddleware';

const router = Router();

router.post("/checkout", requireAuth, createCheckout);

export default router;

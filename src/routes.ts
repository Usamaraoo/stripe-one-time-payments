// src/routes.ts
import { Express } from "express";
import { userRoutes } from "./modules/user";
import paymentRoutes from "./modules/payment";

export function registerRoutes(app: Express) {
  app.use("/api/users", userRoutes);
  app.use("/api/payments", paymentRoutes);
}



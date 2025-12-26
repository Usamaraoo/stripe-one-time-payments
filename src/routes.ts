// src/routes.ts
import { Express } from "express";
import { userRoutes } from "./modules/user";
import paymentRoutes from "./modules/payment";

export function registerRoutes(app: Express) {
  app.use("/users", userRoutes);
  app.use("/payments", paymentRoutes);
}



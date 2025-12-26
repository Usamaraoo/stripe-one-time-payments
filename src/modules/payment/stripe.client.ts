import Stripe from "stripe";

const stripe = new Stripe('stripe secret will come here from .env', {
  apiVersion: "2025-12-15.clover"
});

export default stripe;
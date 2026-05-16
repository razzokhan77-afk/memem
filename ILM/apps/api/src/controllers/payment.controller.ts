import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/http.js';
import { createCheckoutSession, markOrderPaidBySession, stripe } from '../services/payment.service.js';
import { env } from '../config/env.js';
export const checkout = asyncHandler(async (req, res) => ok(res, await createCheckoutSession(req.user!.id, req.params.bookId)));
export const webhook = asyncHandler(async (req, res) => {
  if (!stripe || !env.STRIPE_WEBHOOK_SECRET) return ok(res, { ignored: true });
  const sig = req.headers['stripe-signature'] as string;
  const event = stripe.webhooks.constructEvent(req.body, sig, env.STRIPE_WEBHOOK_SECRET);
  if (event.type === 'checkout.session.completed') { const s = event.data.object as any; await markOrderPaidBySession(s.id, typeof s.payment_intent === 'string' ? s.payment_intent : undefined); }
  ok(res, { received: true });
});

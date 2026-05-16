import Stripe from 'stripe';
import { OrderStatus } from '@prisma/client';
import { env } from '../config/env.js';
import { prisma } from '../config/db.js';
import { AppError } from '../utils/http.js';
export const stripe = env.STRIPE_SECRET_KEY ? new Stripe(env.STRIPE_SECRET_KEY) : null;
export async function createCheckoutSession(buyerId: string, bookId: string) {
  if (!stripe) throw new AppError(503, 'Stripe is not configured', 'STRIPE_NOT_CONFIGURED');
  const book = await prisma.book.findUnique({ where: { id: bookId }, include: { author: true } });
  if (!book || book.status !== 'APPROVED') throw new AppError(404, 'Book not available', 'BOOK_NOT_AVAILABLE');
  if (book.isFree) throw new AppError(400, 'Book is free', 'FREE_BOOK');
  const platformFeeCents = Math.round(book.priceCents * env.PLATFORM_COMMISSION_PERCENT / 100);
  const order = await prisma.order.create({ data: { buyerId, currency: book.currency, subtotalCents: book.priceCents, platformFeeCents, totalCents: book.priceCents, items: { create: { bookId: book.id, sellerId: book.authorId, priceCents: book.priceCents, platformFeeCents, sellerEarningCents: book.priceCents - platformFeeCents } } } });
  const session = await stripe.checkout.sessions.create({ mode: 'payment', line_items: [{ price_data: { currency: book.currency.toLowerCase(), product_data: { name: book.title }, unit_amount: book.priceCents }, quantity: 1 }], success_url: `${env.FRONTEND_URL}/library?payment=success&orderId=${order.id}`, cancel_url: `${env.FRONTEND_URL}/books/${book.id}?payment=cancelled`, metadata: { orderId: order.id } });
  await prisma.order.update({ where: { id: order.id }, data: { stripeSessionId: session.id } });
  return { orderId: order.id, checkoutUrl: session.url };
}
export async function markOrderPaidBySession(sessionId: string, paymentIntentId?: string) {
  const order = await prisma.order.findUnique({ where: { stripeSessionId: sessionId }, include: { items: true, buyer: true } });
  if (!order || order.status === OrderStatus.PAID) return order;
  return prisma.$transaction(async tx => {
    const paid = await tx.order.update({ where: { id: order.id }, data: { status: 'PAID', paidAt: new Date(), stripePaymentIntentId: paymentIntentId } });
    for (const item of order.items) {
      await tx.libraryItem.upsert({ where: { userId_bookId: { userId: order.buyerId, bookId: item.bookId } }, update: {}, create: { userId: order.buyerId, bookId: item.bookId, source: 'purchase' } });
      await tx.wallet.upsert({ where: { userId: item.sellerId }, update: { balanceCents: { increment: item.sellerEarningCents } }, create: { userId: item.sellerId, balanceCents: item.sellerEarningCents } });
      await tx.book.update({ where: { id: item.bookId }, data: { salesCount: { increment: 1 } } });
    }
    return paid;
  });
}

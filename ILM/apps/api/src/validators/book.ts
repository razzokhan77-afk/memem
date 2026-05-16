import { z } from 'zod';
export const createBookSchema = z.object({ body: z.object({ title: z.string().min(2), description: z.string().min(20), categoryId: z.string(), language: z.string().min(2).default('en'), priceCents: z.coerce.number().int().min(0).default(0), currency: z.enum(['USD','EUR','GBP','PKR','INR','AED','SAR','CAD','AUD']).default('USD') }) });
export const reviewSchema = z.object({ body: z.object({ rating: z.number().int().min(1).max(5), comment: z.string().max(2000).optional() }) });

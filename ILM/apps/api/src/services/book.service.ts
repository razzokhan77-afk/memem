import { BookStatus } from '@prisma/client';
import { nanoid } from 'nanoid';
import { prisma } from '../config/db.js';
import { AppError } from '../utils/http.js';
import { slugify } from '../utils/slug.js';
import { presignedDownloadUrl, presignedReadUrl, uploadPrivateObject } from './storage.service.js';
export async function createBook(authorId: string, body: any, files: Record<string, Express.Multer.File[]>) {
  const bookFile = files.book?.[0]; if (!bookFile) throw new AppError(422, 'Book file is required', 'FILE_REQUIRED');
  const cover = files.cover?.[0];
  const bookKey = `books/${authorId}/${nanoid()}-${bookFile.originalname}`;
  const coverKey = cover ? `covers/${authorId}/${nanoid()}-${cover.originalname}` : undefined;
  await uploadPrivateObject(bookKey, bookFile.buffer, bookFile.mimetype);
  if (cover && coverKey) await uploadPrivateObject(coverKey, cover.buffer, cover.mimetype);
  const priceCents = Number(body.priceCents ?? 0);
  await prisma.user.update({ where: { id: authorId }, data: { role: 'AUTHOR' } }).catch(() => undefined);
  return prisma.book.create({ data: { title: body.title, slug: slugify(body.title), description: body.description, authorId, categoryId: body.categoryId, language: body.language ?? 'en', priceCents, isFree: priceCents <= 0, currency: body.currency ?? 'USD', fileKey: bookKey, fileType: bookFile.mimetype, fileSize: bookFile.size, coverKey, status: BookStatus.PENDING } });
}
export async function listBooks(query: any) {
  const page = Math.max(Number(query.page ?? 1), 1), limit = Math.min(Number(query.limit ?? 20), 50);
  const where: any = { status: 'APPROVED' };
  if (query.q) where.OR = [{ title: { contains: query.q, mode: 'insensitive' } }, { description: { contains: query.q, mode: 'insensitive' } }, { author: { name: { contains: query.q, mode: 'insensitive' } } }];
  if (query.categoryId) where.categoryId = query.categoryId;
  if (query.language) where.language = query.language;
  if (query.free === 'true') where.isFree = true;
  if (query.free === 'false') where.isFree = false;
  if (query.minPrice || query.maxPrice) where.priceCents = { gte: Number(query.minPrice ?? 0), lte: Number(query.maxPrice ?? 99999999) };
  if (query.rating) where.avgRating = { gte: Number(query.rating) };
  const [items,total] = await Promise.all([prisma.book.findMany({ where, include: { author: { select: { id: true, name: true } }, category: true }, orderBy: { createdAt: 'desc' }, skip: (page-1)*limit, take: limit }), prisma.book.count({ where })]);
  return { items, total, page, pages: Math.ceil(total/limit) };
}
export async function getBook(id: string) { const book = await prisma.book.findUnique({ where: { id }, include: { author: { select: { id: true, name: true } }, category: true, reviews: { take: 10, orderBy: { createdAt: 'desc' }, include: { user: { select: { name: true } } } } } }); if (!book) throw new AppError(404, 'Book not found', 'BOOK_NOT_FOUND'); return book; }
export async function getAccessUrl(userId: string, bookId: string, mode: 'read'|'download') {
  const book = await prisma.book.findUnique({ where: { id: bookId } }); if (!book) throw new AppError(404,'Book not found','BOOK_NOT_FOUND');
  const owned = book.isFree || await prisma.libraryItem.findUnique({ where: { userId_bookId: { userId, bookId } } });
  if (!owned) throw new AppError(402, 'Purchase required', 'PURCHASE_REQUIRED');
  if (mode === 'download') await prisma.book.update({ where: { id: bookId }, data: { downloadsCount: { increment: 1 } } });
  return { url: mode === 'read' ? await presignedReadUrl(book.fileKey) : await presignedDownloadUrl(book.fileKey, `${book.title}.${book.fileType.includes('epub')?'epub':'pdf'}`) };
}

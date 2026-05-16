import { prisma } from '../config/db.js';
export async function recommendationsFor(userId: string) {
  const owned = await prisma.libraryItem.findMany({ where: { userId }, select: { book: { select: { categoryId: true, language: true } } } });
  const categoryIds = [...new Set(owned.map(x => x.book.categoryId))];
  return prisma.book.findMany({ where: { status: 'APPROVED', categoryId: categoryIds.length ? { in: categoryIds } : undefined, libraryItems: { none: { userId } } }, orderBy: [{ avgRating: 'desc' }, { salesCount: 'desc' }], take: 12, include: { author: { select: { name: true } }, category: true } });
}

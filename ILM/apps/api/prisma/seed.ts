import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { nanoid } from 'nanoid';
const prisma = new PrismaClient();
async function main() {
  const categories = ['Fiction','Business','Technology','Science','Religion','History','Education'];
  for (const name of categories) await prisma.category.upsert({ where: { slug: name.toLowerCase() }, update: {}, create: { name, slug: name.toLowerCase() } });
  const passwordHash = await bcrypt.hash('Admin@123456', 12);
  await prisma.user.upsert({ where: { email: 'admin@ilm.local' }, update: {}, create: { email: 'admin@ilm.local', passwordHash, name: 'ILM Admin', role: Role.ADMIN, referralCode: nanoid(10), wallet: { create: {} }, readingStreak: { create: {} } } });
}
main().finally(() => prisma.$disconnect());

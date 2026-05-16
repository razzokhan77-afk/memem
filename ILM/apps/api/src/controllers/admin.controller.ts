import { prisma } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/http.js';
export const analytics = asyncHandler(async (_req,res)=> {
  const now = new Date(); const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const [activeUsers, monthlyRevenue, topSellers, mostDownloaded] = await Promise.all([
    prisma.user.count({ where: { isBanned: false } }),
    prisma.order.aggregate({ where: { status:'PAID', paidAt:{ gte:start } }, _sum:{ totalCents:true, platformFeeCents:true } }),
    prisma.user.findMany({ where:{ role:{ in:['AUTHOR','ADMIN'] } }, select:{ id:true,name:true,_count:{select:{sales:true}}}, take:10 }),
    prisma.book.findMany({ where:{ status:'APPROVED' }, orderBy:{ downloadsCount:'desc' }, take:10 })
  ]);
  ok(res,{activeUsers, monthlyRevenue, topSellers, mostDownloaded});
});
export const banUser = asyncHandler(async (req,res)=>ok(res, await prisma.user.update({ where:{id:req.params.id}, data:{isBanned:true} })));
export const createCategory = asyncHandler(async (req,res)=>ok(res, await prisma.category.create({ data:req.body }),201));
export const withdrawals = asyncHandler(async (_req,res)=>ok(res, await prisma.withdrawalRequest.findMany({ orderBy:{createdAt:'desc'}, include:{user:{select:{email:true,name:true}}} })));

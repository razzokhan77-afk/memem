import { prisma } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/http.js';
export const library = asyncHandler(async (req,res)=>ok(res, await prisma.libraryItem.findMany({ where:{userId:req.user!.id}, include:{book:{include:{author:{select:{name:true}}, category:true}}}, orderBy:{acquiredAt:'desc'} })));
export const wishlist = asyncHandler(async (req,res)=>ok(res, await prisma.wishlistItem.findMany({ where:{userId:req.user!.id}, include:{book:true}, orderBy:{createdAt:'desc'} })));
export const addWishlist = asyncHandler(async (req,res)=>ok(res, await prisma.wishlistItem.upsert({ where:{userId_bookId:{userId:req.user!.id,bookId:req.params.bookId}}, update:{}, create:{userId:req.user!.id,bookId:req.params.bookId} })));
export const progress = asyncHandler(async (req,res)=>ok(res, await prisma.readingProgress.upsert({ where:{userId_bookId:{userId:req.user!.id,bookId:req.params.bookId}}, update:req.body, create:{userId:req.user!.id,bookId:req.params.bookId,...req.body} })));
export const bookmark = asyncHandler(async (req,res)=>ok(res, await prisma.bookmark.create({ data:{userId:req.user!.id, bookId:req.params.bookId, page:Number(req.body.page), note:req.body.note} }),201));
export const notifications = asyncHandler(async (req,res)=>ok(res, await prisma.notification.findMany({ where:{userId:req.user!.id}, orderBy:{createdAt:'desc'}, take:50 })));

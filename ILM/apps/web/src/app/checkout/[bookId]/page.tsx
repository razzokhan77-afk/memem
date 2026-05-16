'use client';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api';
export default function Checkout(){ const {bookId}=useParams<{bookId:string}>(); async function checkout(){ const r=await api<{checkoutUrl:string}>(`/payments/checkout/${bookId}`,{method:'POST'}); location.href=r.checkoutUrl; } return <div className="card mx-auto max-w-lg text-center"><h1 className="text-3xl font-black">Secure Stripe Checkout</h1><p className="my-4 text-slate-500">Complete your payment to unlock protected download and reader access.</p><button onClick={checkout} className="btn">Continue to Stripe</button></div> }

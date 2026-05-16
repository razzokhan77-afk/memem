'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api';
export default function Reader(){ const {id}=useParams<{id:string}>(); const [url,setUrl]=useState(''); const [err,setErr]=useState(''); useEffect(()=>{api<{url:string}>(`/books/${id}/access?mode=read`).then(r=>setUrl(r.url)).catch(e=>setErr(e.message));},[id]); async function saveProgress(){ await api(`/users/progress/${id}`,{method:'PUT',body:JSON.stringify({currentPage:1,percent:10})}).catch(()=>{}); } if(err) return <p className="card text-red-500">{err}</p>; return <div className="space-y-4"><div className="flex justify-between"><h1 className="text-2xl font-black">ILM Reader</h1><button onClick={saveProgress} className="btn">Save progress</button></div>{url?<iframe title="reader" src={url} className="h-[78vh] w-full rounded-2xl border dark:border-slate-800"/>:<p>Preparing secure reader...</p>}</div> }

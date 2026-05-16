'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BookOpen, Moon, Sun } from 'lucide-react';
export function Nav() {
  const [dark,setDark]=useState(false);
  useEffect(()=>{ document.documentElement.classList.toggle('dark', dark); },[dark]);
  return <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80"><nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3"><Link href="/" className="flex items-center gap-2 text-xl font-black"><BookOpen className="text-brand-500"/> ILM</Link><div className="flex items-center gap-4 text-sm"><Link href="/library">Library</Link><Link href="/seller/admin">Seller</Link><Link href="/auth/login">Login</Link><button aria-label="toggle theme" onClick={()=>setDark(!dark)} className="rounded-xl border p-2 dark:border-slate-700">{dark?<Sun size={18}/>:<Moon size={18}/>}</button></div></nav></header>;
}

import { api, Book } from '@/lib/api';
import { BookCard } from '@/components/BookCard';
import { SearchBar } from '@/components/SearchBar';
export default async function Home({ searchParams }: { searchParams: Record<string,string|undefined> }) {
  const qs = new URLSearchParams(Object.entries(searchParams).filter(([,v])=>v) as [string,string][]).toString();
  const data = await api<{items: Book[]}>(`/books?${qs}`).catch(()=>({items:[]}));
  return <section className="space-y-8"><div className="rounded-3xl bg-gradient-to-br from-slate-950 to-brand-700 p-10 text-white"><h1 className="text-4xl font-black md:text-6xl">Read, publish, and sell knowledge globally.</h1><p className="mt-4 max-w-2xl text-lg text-slate-200">ILM is a secure cross-platform marketplace for PDF and EPUB books.</p></div><SearchBar/><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{data.items.map(b=><BookCard key={b.id} book={b}/>)}</div></section>;
}

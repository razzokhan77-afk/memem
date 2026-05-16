'use client';
import { useEffect, useState } from 'react';
import { api, Book } from '@/lib/api';
import { BookCard } from '@/components/BookCard';
export default function Library(){ const [items,setItems]=useState<{book:Book}[]>([]); useEffect(()=>{api<{book:Book}[]>('/users/library').then(setItems).catch(()=>{})},[]); return <section><h1 className="mb-6 text-3xl font-black">My Library</h1><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{items.map(i=><BookCard key={i.book.id} book={i.book}/>)}</div></section> }

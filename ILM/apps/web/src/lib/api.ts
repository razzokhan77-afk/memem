const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';
export type ApiResult<T> = { success: boolean; data: T };
export function getToken() { if (typeof window === 'undefined') return undefined; return localStorage.getItem('ilm_token') ?? undefined; }
export function setToken(token: string) { localStorage.setItem('ilm_token', token); }
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers: HeadersInit = { ...(init.body instanceof FormData ? {} : { 'Content-Type':'application/json' }), ...(init.headers ?? {}) };
  const token = getToken(); if (token) (headers as Record<string,string>).Authorization = `Bearer ${token}`;
  const res = await fetch(`${API}${path}`, { ...init, headers, cache: 'no-store' });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.error?.message ?? 'Request failed');
  return json.data as T;
}
export type Book = { id:string; title:string; description:string; priceCents:number; isFree:boolean; avgRating:number; language:string; author?:{name:string}; category?:{name:string}; fileType?:string; downloadsCount?:number; salesCount?:number; };

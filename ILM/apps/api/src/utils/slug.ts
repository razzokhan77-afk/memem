import { nanoid } from 'nanoid';
export const slugify = (s: string) => `${s.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')}-${nanoid(6)}`;

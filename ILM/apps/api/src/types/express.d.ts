import { Role } from '@prisma/client';
declare global { namespace Express { interface User { id: string; role: Role; email: string; isBanned: boolean } interface Request { user?: User } } }
export {};

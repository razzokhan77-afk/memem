import multer from 'multer';
import { AppError } from '../utils/http.js';
import { env } from '../config/env.js';
const storage = multer.memoryStorage();
const fileFilter: multer.Options['fileFilter'] = (_req, file, cb) => {
  const allowed = ['application/pdf','application/epub+zip','image/jpeg','image/png','image/webp'];
  if (!allowed.includes(file.mimetype)) return cb(new AppError(415, 'Unsupported file type', 'UNSUPPORTED_MEDIA_TYPE') as unknown as null, false);
  cb(null, true);
};
export const uploadBookAssets = multer({ storage, fileFilter, limits: { fileSize: env.MAX_BOOK_UPLOAD_MB * 1024 * 1024, files: 2 } }).fields([{ name: 'book', maxCount: 1 }, { name: 'cover', maxCount: 1 }]);

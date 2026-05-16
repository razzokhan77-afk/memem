import { PutObjectCommand, GetObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { env } from '../config/env.js';
export const s3 = new S3Client({ region: env.AWS_REGION });
export async function uploadPrivateObject(key: string, body: Buffer, contentType: string) {
  await s3.send(new PutObjectCommand({ Bucket: env.AWS_S3_BUCKET, Key: key, Body: body, ContentType: contentType, ServerSideEncryption: 'AES256' }));
  return key;
}
export async function presignedDownloadUrl(key: string, filename: string, expiresIn = 300) {
  return getSignedUrl(s3, new GetObjectCommand({ Bucket: env.AWS_S3_BUCKET, Key: key, ResponseContentDisposition: `attachment; filename="${filename.replace(/"/g,'')}"` }), { expiresIn });
}
export async function presignedReadUrl(key: string, expiresIn = 300) {
  return getSignedUrl(s3, new GetObjectCommand({ Bucket: env.AWS_S3_BUCKET, Key: key }), { expiresIn });
}

import sendgrid from 'sendgrid';
import { env } from '../config/env.js';
export async function sendEmail(to: string, subject: string, html: string) {
  if (!env.SENDGRID_API_KEY) return;
  const sg = sendgrid(env.SENDGRID_API_KEY);
  const request = sg.emptyRequest({ method: 'POST', path: '/v3/mail/send', body: { personalizations: [{ to: [{ email: to }] }], from: { email: env.EMAIL_FROM }, subject, content: [{ type: 'text/html', value: html }] } });
  await sg.API(request);
}

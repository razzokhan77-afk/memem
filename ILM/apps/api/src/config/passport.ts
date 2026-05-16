import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { nanoid } from 'nanoid';
import { prisma } from './db.js';
import { env } from './env.js';
if (env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET) {
  passport.use(new GoogleStrategy({ clientID: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET, callbackURL: env.GOOGLE_CALLBACK_URL ?? `${env.API_URL}/api/v1/auth/google/callback` }, async (_access, _refresh, profile, done) => {
    try {
      const email = profile.emails?.[0]?.value;
      if (!email) return done(new Error('Google account has no email'));
      const user = await prisma.user.upsert({ where: { email }, update: { googleId: profile.id, avatarUrl: profile.photos?.[0]?.value }, create: { email, googleId: profile.id, name: profile.displayName || email.split('@')[0], avatarUrl: profile.photos?.[0]?.value, referralCode: nanoid(10), wallet: { create: {} }, readingStreak: { create: {} } } });
      done(null, user);
    } catch (e) { done(e as Error); }
  }));
}
export { passport };

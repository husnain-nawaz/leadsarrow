import jwt from 'jsonwebtoken';

const GOOGLE_CERTS = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
const project = process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID || 'ai-studio-applet-webapp-dbdba';
let cached: { certificates: Record<string, string>; expiresAt: number } | undefined;
let pending: Promise<NonNullable<typeof cached>> | undefined;

async function getCertificates() {
  if (cached && cached.expiresAt > Date.now()) return cached;
  pending ??= (async () => {
    const response = await fetch(GOOGLE_CERTS, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error('Google sign-in verification is temporarily unavailable.');
    const seconds = Number(response.headers.get('Cache-Control')?.match(/max-age=(\d+)/)?.[1]) || 60;
    cached = { certificates: await response.json(), expiresAt: Date.now() + seconds * 1000 };
    return cached;
  })().finally(() => { pending = undefined; });
  return pending;
}

export async function verifyFirebaseGoogleIdentity(token: unknown) {
  const invalid = () => new Error('Google sign-in could not be verified.');
  if (typeof token !== 'string' || token.length > 16000) throw invalid();
  const header = jwt.decode(token, { complete: true })?.header;
  if (header?.alg !== 'RS256' || !header.kid) throw invalid();
  const { certificates } = await getCertificates();
  if (!Object.hasOwn(certificates, header.kid)) throw invalid();
  const claims = jwt.verify(token, certificates[header.kid], {
    algorithms: ['RS256'],
    audience: project,
    issuer: `https://securetoken.google.com/${project}`
  });
  const now = Math.floor(Date.now() / 1000);
  if (typeof claims === 'string' || !claims.sub || claims.sub.length > 128 ||
      !Number.isFinite(claims.exp) || typeof claims.iat !== 'number' || claims.iat > now ||
      typeof claims.auth_time !== 'number' || claims.auth_time > now ||
      claims.firebase?.sign_in_provider !== 'google.com' || claims.email_verified !== true || typeof claims.email !== 'string') {
    throw invalid();
  }
  return { sub: claims.sub, email: claims.email as string, name: typeof claims.name === 'string' ? claims.name : undefined, picture: typeof claims.picture === 'string' ? claims.picture : undefined };
}

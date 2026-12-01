export type Decision = 'ALLOW' | 'BLOCK' | 'PENDING';
export type Classification = 'ACADEMIC' | 'TECHNICAL' | 'ENTERTAINMENT' | 'AMBIGUOUS';

const YOUTUBE = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be'];
const INSTAGRAM = ['instagram.com', 'www.instagram.com', 'm.instagram.com'];
const hostOf = (raw: string) => { try { return new URL(raw).hostname.toLowerCase(); } catch { return ''; } };

export function youtubeVideoId(raw: string): string | null {
  try { const u = new URL(raw); if (!YOUTUBE.includes(u.hostname.toLowerCase())) return null; if (u.hostname.endsWith('youtu.be')) return u.pathname.slice(1).split('/')[0] || null; return u.searchParams.get('v') || (u.pathname.match(/^\/shorts\/([^/]+)/)?.[1] ?? null); } catch { return null; }
}

export function decideUrl(raw: string, approvedIds: ReadonlySet<string>, instagramSecondsUsed: number, allowance = 900): Decision {
  const host = hostOf(raw); if (YOUTUBE.includes(host)) { const id = youtubeVideoId(raw); return id && approvedIds.has(id) ? 'ALLOW' : 'BLOCK'; }
  if (INSTAGRAM.includes(host)) { const p = new URL(raw).pathname.toLowerCase(); return /\/reels?\b/.test(p) ? 'BLOCK' : 'ALLOW'; }
  return 'ALLOW';
}

export function approvalAllowed(classification: Classification, humanApproved: boolean) { return humanApproved && (classification === 'ACADEMIC' || classification === 'TECHNICAL'); }

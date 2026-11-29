import { NextResponse } from 'next/server';

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 5;

type Bucket = { count: number; resetTime: number };

const memoryBuckets = new Map<string, Bucket>();

function memoryRateLimit(ip: string): { allowed: boolean; remaining: number } {
    const now = Date.now();

    if (memoryBuckets.size > 500) {
        for (const [key, val] of memoryBuckets) {
            if (now > val.resetTime) memoryBuckets.delete(key);
        }
    }

    const entry = memoryBuckets.get(ip);
    if (!entry || now > entry.resetTime) {
        memoryBuckets.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
        return { allowed: true, remaining: MAX_REQUESTS - 1 };
    }

    if (entry.count >= MAX_REQUESTS) {
        return { allowed: false, remaining: 0 };
    }

    entry.count++;
    return { allowed: true, remaining: MAX_REQUESTS - entry.count };
}

function redisConfig(): { url: string; token: string } | null {
    const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
    if (!url || !token) return null;
    return { url: url.replace(/\/$/, ''), token };
}

/**
 * Fixed-window counter in Upstash Redis / Vercel KV when those REST env vars
 * exist. Serverless instances do not share the in-memory map, so without a
 * shared store the limit is per instance only.
 * Returns null when no store is configured or the store cannot be reached.
 */
async function sharedRateLimit(ip: string): Promise<{ allowed: boolean; remaining: number } | null> {
    const cfg = redisConfig();
    if (!cfg) return null;

    const key = `hv:rl:${ip.replace(/[^\w.:-]/g, '_').slice(0, 80)}`;
    const windowSec = Math.ceil(RATE_LIMIT_WINDOW_MS / 1000);

    try {
        const res = await fetch(`${cfg.url}/pipeline`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${cfg.token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify([
                ['SET', key, '0', 'EX', windowSec, 'NX'],
                ['INCR', key],
            ]),
            cache: 'no-store',
        });

        if (!res.ok) return null;

        const body = await res.json() as { result?: unknown; error?: string }[];
        if (!Array.isArray(body) || body[1]?.error) return null;

        const count = Number(body[1]?.result);
        if (!Number.isFinite(count)) return null;

        return {
            allowed: count <= MAX_REQUESTS,
            remaining: Math.max(0, MAX_REQUESTS - count),
        };
    } catch (err) {
        console.error('Shared rate limit unavailable, using in-memory fallback:', err);
        return null;
    }
}

export async function rateLimit(ip: string): Promise<{ allowed: boolean; remaining: number }> {
    const shared = await sharedRateLimit(ip);
    if (shared) return shared;
    return memoryRateLimit(ip);
}

export function rateLimitResponse() {
    return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        {
            status: 429,
            headers: { 'Retry-After': String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)) },
        }
    );
}

export function getClientIp(request: Request): string {
    const forwarded = request.headers.get('x-forwarded-for');
    if (forwarded) return forwarded.split(',')[0].trim();
    const vercelForwarded = request.headers.get('x-vercel-forwarded-for');
    if (vercelForwarded) return vercelForwarded.split(',')[0].trim();
    const realIp = request.headers.get('x-real-ip');
    if (realIp) return realIp;
    return 'unknown';
}

import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { comparePassword, signToken } from '../../../lib/auth';

const USERS_PATH = path.join(process.cwd(), 'data', 'users.json');

async function readUsers(): Promise<any[]> {
  const txt = await fs.readFile(USERS_PATH, 'utf8').catch(() => '[]');
  try {
    return JSON.parse(txt || '[]');
  } catch (e) {
    return [];
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const email = body.email ?? body.contactEmail ?? null;
    const password = body.password ?? null;
    if (!email || !password) return NextResponse.json({ success: false, message: 'Missing credentials' }, { status: 400 });

    const users = await readUsers();
    const user = users.find(u => String(u.email).toLowerCase() === String(email).toLowerCase());
    if (!user) return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
    const ok = await comparePassword(String(password), user.passwordHash);
    if (!ok) return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });

    const token = signToken({ email, role: user.role ?? 'user' });
    return NextResponse.json({ success: true, token, role: user.role ?? 'user' }, { status: 200 });
  } catch (err) {
    console.error('login route error', err);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}

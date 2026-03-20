import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import db from '../../../../lib/db';
import { NextResponse } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'; // In production, set via environment

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
    const user = stmt.get(username);

    // Fallback to hard-coded admin credentials if DB user is missing.
    if (!user) {
      if (username === 'admin' && password === 'admin123') {
        const token = jwt.sign({ username: 'admin' }, JWT_SECRET, { expiresIn: '1d' });
        return NextResponse.json({ token });
      }

      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    if (!bcrypt.compareSync(password, user.password)) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1d' });

    return NextResponse.json({ token });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


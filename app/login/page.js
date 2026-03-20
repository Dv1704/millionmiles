'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAuthToken, setAuthToken } from '../../lib/fetchWithAuth';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
 
  useEffect(() => {
    setMounted(true);
  }, []);
 
  useEffect(() => {
    if (!mounted) return;
    // If already logged in, redirect to home.
    if (getAuthToken()) {
      router.push('/');
    }
  }, [router, mounted]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (res.ok) {
        setAuthToken(data.token, remember);
        router.push('/');
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  if (!mounted) return null;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px' }}>
      <div className="glass-card animate-fade-in" style={{ padding: '40px', maxWidth: '400px', width: '100%' }}>
        <h1 style={{ 
          textAlign: 'center', 
          marginBottom: '30px', 
          backgroundImage: 'linear-gradient(to right, var(--primary), var(--secondary))', 
          WebkitBackgroundClip: 'text', 
          backgroundClip: 'text',
          color: 'transparent',
          fontSize: '2.5rem' 
        }}>
          Admin Login
        </h1>
        
        {error && <p style={{ color: '#ff4d4f', textAlign: 'center', marginBottom: '20px' }}>{error}</p>}
        
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', opacity: 0.8 }}>Username</label>
            <input 
              className="input-field" 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required 
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '8px', opacity: 0.8 }}>Password</label>
            <input 
              className="input-field" 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', opacity: 0.8 }}>
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Remember me (keep me logged in)
          </label>
          
          <button className="vibrant-button" type="submit" style={{ marginTop: '10px' }}>
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

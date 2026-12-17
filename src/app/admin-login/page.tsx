'use client';

import { API_URL } from '@/lib/api';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Image from 'next/image';

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Redirect to dashboard if already logged in
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Client-side validation
    const errors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      errors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!password) {
      errors.password = 'Password is required.';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;
    
    setError('');
    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/v1/auth/login`, { email, password }, { withCredentials: true });
      const data = res.data;

      if (data.success) {
        localStorage.setItem('adminToken', data.data.token);
        localStorage.setItem('adminUser', JSON.stringify(data.data));

        router.push('/dashboard');
      } else {
        setError(data.message || 'Invalid email or password');
      }
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data?.message || `Login failed (${err.response.status})`);
      } else {
        setError('Connection refused. Is the backend server running?');
      }
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    'w-full h-12 bg-ink-50 text-ink-900 placeholder-ink-400 rounded-xl border pl-11 text-[15px] transition-colors focus:bg-white focus:outline-none focus:ring-4';
  const inputState = (hasError?: string) =>
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-ink-200 hover:border-ink-300 focus:border-brand-500 focus:ring-brand-100';

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 py-10 relative overflow-hidden">
      {/* Soft botanical wash */}
      <div className="absolute -top-40 -left-40 w-[28rem] h-[28rem] rounded-full bg-brand-100/60 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[28rem] h-[28rem] rounded-full bg-parchment blur-3xl pointer-events-none" />

      <div className="w-full max-w-[420px] bg-white rounded-3xl p-7 sm:p-10 shadow-xl shadow-brand-950/5 border border-ink-200/70 relative z-10">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <Image src="/logo.png" alt="Choose me natural soap" width={132} height={114} priority className="w-[132px] h-auto mb-5" />
          <h1 className="font-serif text-ink-900 text-[26px] sm:text-[28px] leading-tight mb-1.5">Admin Portal</h1>
          <p className="text-ink-500 text-sm">Sign in to manage your Choose me natural soap store</p>
        </div>

        {error && (
          <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-[13px] p-3 rounded-xl mb-6 text-center font-medium">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleLogin} noValidate>

          {/* Email */}
          <div>
            <label htmlFor="admin-email" className="block text-ink-700 text-[13px] font-semibold mb-2">Email address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-ink-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setFieldErrors(prev => ({...prev, email: undefined})); }}
                placeholder="admin@choosemenatural.com"
                aria-invalid={!!fieldErrors.email}
                className={`${inputBase} pr-4 ${inputState(fieldErrors.email)}`}
              />
            </div>
            {fieldErrors.email && <p className="text-red-600 text-xs mt-1.5 font-medium">{fieldErrors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="admin-password" className="block text-ink-700 text-[13px] font-semibold mb-2">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-ink-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </div>
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setFieldErrors(prev => ({...prev, password: undefined})); }}
                placeholder="••••••••"
                aria-invalid={!!fieldErrors.password}
                className={`${inputBase} pr-12 ${inputState(fieldErrors.password)}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 w-12 flex items-center justify-center text-ink-400 hover:text-brand-700 transition-colors"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                )}
              </button>
            </div>
            {fieldErrors.password && <p className="text-red-600 text-xs mt-1.5 font-medium">{fieldErrors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 mt-2 bg-brand-700 hover:bg-brand-800 active:bg-brand-900 text-white rounded-xl font-semibold text-[15px] flex items-center justify-center gap-2 transition-colors shadow-md shadow-brand-900/15 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in…' : 'Sign in to dashboard'}
            {!loading && <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>}
          </button>
        </form>

        <p className="mt-8 pt-6 border-t border-ink-100 text-center text-ink-400 text-xs">
          © {new Date().getFullYear()} Choose me natural soap · Authorised staff only
        </p>
      </div>
    </div>
  );
}

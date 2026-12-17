'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { endSession } from '@/lib/api';

/** True when the JWT is malformed or past its `exp`. The server still checks the signature. */
const isExpired = (token: string) => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
};

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin-login');
    } else if (isExpired(token)) {
      endSession();
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  // Show a loading spinner while checking authentication to prevent UI flashing
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ink-50">
        <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return <>{children}</>;
}

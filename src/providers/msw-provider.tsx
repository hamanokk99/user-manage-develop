"use client"
import { useEffect } from 'react';

export function MSWProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      const MockServer = () => import('@/mocks/worker');
      MockServer();
    }
  }, []);

  return <>{children}</>
}
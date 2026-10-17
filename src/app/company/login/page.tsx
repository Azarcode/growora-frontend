'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CompanyLoginRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/login?type=company');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-8 h-8 border-2 border-[#001254] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

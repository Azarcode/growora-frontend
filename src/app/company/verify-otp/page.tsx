'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function CompanyVerifyOtpRedirect() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';

  useEffect(() => {
    router.replace(`/verify-otp?type=company${email ? `&email=${encodeURIComponent(email)}` : ''}`);
  }, [router, email]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-8 h-8 border-2 border-[#001254] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <CompanyVerifyOtpRedirect />
    </Suspense>
  );
}

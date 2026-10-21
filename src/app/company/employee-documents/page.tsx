'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function EmployeeDocumentsRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/company/documents');
  }, [router]);

  return (
    <div className="p-10 text-center text-xs text-slate-400">
      Redirecting to Company Documents...
    </div>
  );
}

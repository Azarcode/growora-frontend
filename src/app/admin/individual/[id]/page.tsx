import { Suspense } from 'react';
import { Loader2 } from 'lucide-react';
import { AdminIndividualDetailContent } from './individual-detail-content';

export const instant = false;

async function IndividualDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <AdminIndividualDetailContent userId={id} />;
}

export default function AdminIndividualDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <Loader2 className="w-8 h-8 animate-spin text-[#001254]" />
        </div>
      }
    >
      <IndividualDetailLoader params={params} />
    </Suspense>
  );
}

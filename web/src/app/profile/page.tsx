import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { ProfileSession } from "@/components/ProfileSession";

function ProfileFallback() {
  return (
    <div className="animate-pulse rounded-3xl border border-snow/10 bg-void-elevated p-8">
      <div className="h-4 w-24 rounded bg-snow/10" />
      <div className="mt-4 h-8 w-48 rounded bg-snow/10" />
      <div className="mt-3 h-4 w-64 rounded bg-snow/10" />
    </div>
  );
}

export default function ProfilePage() {
  return (
    <AppShell
      title="Your profile"
      subtitle="Same polished product for members and clients — web and mobile."
    >
      <Suspense fallback={<ProfileFallback />}>
        <ProfileSession />
      </Suspense>
    </AppShell>
  );
}

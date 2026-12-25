import { AppShell } from "@/components/AppShell";
import { DiscoverFeed } from "@/components/DiscoverFeed";
import { demoProfiles } from "@/lib/profiles";

export default function DiscoverPage() {
  return (
    <AppShell
      title="Discover"
      subtitle="Like a photo or prompt with a note — the way Hinge wins. Halo AI gives convo tips; you write the message."
    >
      <DiscoverFeed profiles={demoProfiles} />
    </AppShell>
  );
}

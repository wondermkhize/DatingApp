import { AppShell } from "@/components/AppShell";

const threads = [
  {
    name: "Amina",
    preview: "Okay but which bunny chow spot first — yours or mine?",
    time: "2m",
    context: "Liked: Together we could",
  },
  {
    name: "Noah",
    preview: "Gallery + dinner sounds perfect. Thursday free?",
    time: "1h",
    context: "Liked: First date idea",
  },
  {
    name: "Theo",
    preview: "Sunrise run then coffee — I’m in if you are.",
    time: "Yesterday",
    context: "Liked: My simple pleasures",
  },
];

export default function MessagesPage() {
  return (
    <AppShell
      title="Messages"
      subtitle="Chats start with context — the prompt or photo they liked."
    >
      <ul className="divide-y divide-snow/10 overflow-hidden rounded-3xl border border-snow/10 bg-void-elevated">
        {threads.map((thread, i) => (
          <li
            key={thread.name}
            className={`animate-rise-scale flex cursor-pointer items-center justify-between gap-4 px-5 py-4 transition hover:bg-snow/5 stagger-${i + 1}`}
          >
            <div>
              <p className="font-medium">{thread.name}</p>
              <p className="mt-0.5 text-[0.65rem] uppercase tracking-[0.12em] text-champagne">
                {thread.context}
              </p>
              <p className="mt-1 text-sm text-haze">{thread.preview}</p>
            </div>
            <span className="shrink-0 text-xs text-haze">{thread.time}</span>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}

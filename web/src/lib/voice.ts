export function speakHost(text: string, enabled = true) {
  if (!enabled || typeof window === "undefined") return;
  if (!("speechSynthesis" in window)) return;

  const clean = text.replace(/[^\w\s.,!?'-]/g, " ").trim();
  if (!clean) return;

  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(clean.slice(0, 180));
  utter.rate = 0.95;
  utter.pitch = 1.05;
  utter.volume = 0.9;

  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find((v) => /en(-|_)ZA|en(-|_)GB|en(-|_)US/i.test(v.lang)) ??
    voices.find((v) => v.lang.startsWith("en")) ??
    voices[0];
  if (preferred) utter.voice = preferred;

  window.speechSynthesis.speak(utter);
}

export function stopHostVoice() {
  if (typeof window === "undefined") return;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

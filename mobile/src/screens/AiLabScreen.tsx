import { ScrollView, StyleSheet, Text, View } from "react-native";
import { generateProfileCoach } from "../ai/haloAi";
import { DiligentBadge } from "../components/DiligentBadge";
import { colors, spacing } from "../theme";

const features = [
  {
    title: "Match scoring",
    body: "Halo AI ranks compatibility from interests, city, and vibe signals before you swipe.",
  },
  {
    title: "Icebreakers",
    body: "Personalized openers so your first message feels natural, not copy-paste.",
  },
  {
    title: "Conversation coach",
    body: "Live tips on tone, timing, and when to suggest a real-world meetup.",
  },
  {
    title: "Safety lens",
    body: "Flags rushed intimacy and suggests safer first-date patterns — built with Diligent Dev standards.",
  },
];

export function AiLabScreen() {
  const tips = generateProfileCoach("You");

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>HALO AI</Text>
      <Text style={styles.title}>Your dating co-pilot</Text>
      <Text style={styles.sub}>
        Advanced AI is woven into discover, chat, and profile — not bolted on.
      </Text>

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>On-device intelligence</Text>
        <Text style={styles.heroBody}>
          Match scores, icebreakers, and coach tips run locally in this build.
          Plug in your preferred model API later for deeper personalization.
        </Text>
      </View>

      {features.map((feature) => (
        <View key={feature.title} style={styles.card}>
          <Text style={styles.cardTitle}>{feature.title}</Text>
          <Text style={styles.cardBody}>{feature.body}</Text>
        </View>
      ))}

      <Text style={styles.section}>Profile coach</Text>
      {tips.map((tip) => (
        <View key={tip} style={styles.tip}>
          <Text style={styles.tipText}>{tip}</Text>
        </View>
      ))}

      <DiligentBadge />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.void },
  content: { padding: spacing.lg, paddingBottom: 40, gap: 12 },
  kicker: {
    color: colors.ai,
    letterSpacing: 2,
    fontSize: 11,
    fontWeight: "800",
  },
  title: { color: colors.snow, fontSize: 30, fontWeight: "800" },
  sub: { color: colors.haze, fontSize: 15, lineHeight: 22, marginBottom: 8 },
  hero: {
    backgroundColor: colors.aiSoft,
    borderRadius: 22,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: "rgba(124,156,255,0.35)",
    gap: 8,
  },
  heroTitle: { color: colors.snow, fontSize: 18, fontWeight: "700" },
  heroBody: { color: colors.haze, fontSize: 14, lineHeight: 20 },
  card: {
    backgroundColor: colors.elevated,
    borderRadius: 18,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
  },
  cardTitle: { color: colors.snow, fontSize: 16, fontWeight: "700" },
  cardBody: { color: colors.haze, fontSize: 13, lineHeight: 19 },
  section: {
    marginTop: 8,
    color: colors.champagne,
    fontWeight: "700",
    letterSpacing: 1,
  },
  tip: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 12,
  },
  tipText: { color: colors.snow, fontSize: 13, lineHeight: 19 },
});

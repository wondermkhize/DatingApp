import { ScrollView, StyleSheet, Text, View } from "react-native";
import { DiligentBadge } from "../components/DiligentBadge";
import { generateProfileCoach } from "../ai/haloAi";
import { colors, spacing } from "../theme";

export function ProfileScreen() {
  const tips = generateProfileCoach("Halo member");

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>PROFILE</Text>
      <Text style={styles.title}>You on Halo</Text>

      <View style={styles.card}>
        <Text style={styles.name}>Halo member</Text>
        <Text style={styles.meta}>Android · iOS · Web synced</Text>
        <Text style={styles.body}>
          Complete your profile for sharper Halo AI scores and better matches.
        </Text>
      </View>

      <Text style={styles.section}>AI profile coach</Text>
      {tips.map((tip) => (
        <View key={tip} style={styles.tip}>
          <Text style={styles.tipText}>{tip}</Text>
        </View>
      ))}

      <View style={styles.partner}>
        <Text style={styles.section}>Built with Diligent Dev</Text>
        <Text style={styles.body}>
          Official partner for product craft, trust, and delivery standards.
        </Text>
        <DiligentBadge />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.void },
  content: { padding: spacing.lg, paddingBottom: 40, gap: 12 },
  kicker: {
    color: colors.champagne,
    letterSpacing: 2,
    fontSize: 11,
    fontWeight: "700",
  },
  title: { color: colors.snow, fontSize: 30, fontWeight: "800" },
  card: {
    backgroundColor: colors.elevated,
    borderRadius: 22,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
  },
  name: { color: colors.snow, fontSize: 22, fontWeight: "800" },
  meta: { color: colors.ai, fontSize: 13 },
  body: { color: colors.haze, fontSize: 14, lineHeight: 20 },
  section: {
    marginTop: 8,
    color: colors.snow,
    fontWeight: "700",
    fontSize: 16,
  },
  tip: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 12,
  },
  tipText: { color: colors.snow, fontSize: 13, lineHeight: 19 },
  partner: { gap: 10, marginTop: 8 },
});

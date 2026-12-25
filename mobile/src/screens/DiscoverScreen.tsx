import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { profiles } from "../data/profiles";
import { generateAiInsight } from "../ai/haloAi";
import { colors, spacing } from "../theme";
import { DiligentBadge } from "../components/DiligentBadge";

export function DiscoverScreen() {
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<string[]>([]);
  const profile = profiles[index];
  const insight = useMemo(
    () => (profile ? generateAiInsight(profile) : null),
    [profile],
  );

  if (!profile || !insight) {
    return (
      <View style={styles.empty}>
        <Text style={styles.title}>You&apos;re all caught up</Text>
        <Text style={styles.sub}>
          Liked {liked.length} people. Check Matches for mutual sparks.
        </Text>
        <DiligentBadge />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.kicker}>HALO DISCOVER</Text>
      <Text style={styles.title}>Find your people</Text>

      <View style={styles.card}>
        <Image source={{ uri: profile.photo }} style={styles.photo} />
        <LinearGradient
          colors={["transparent", "rgba(11,11,15,0.3)", "rgba(11,11,15,0.95)"]}
          style={styles.overlay}
        >
          <Text style={styles.name}>
            {profile.name}, {profile.age}
          </Text>
          <Text style={styles.city}>{profile.city}</Text>
          <Text style={styles.bio}>{profile.bio}</Text>
          <View style={styles.chips}>
            {profile.interests.map((item) => (
              <View key={item} style={styles.chip}>
                <Text style={styles.chipText}>{item}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>
      </View>

      <View style={styles.aiCard}>
        <View style={styles.aiHeader}>
          <Text style={styles.aiBadge}>HALO AI</Text>
          <Text style={styles.score}>{insight.matchScore}% match</Text>
        </View>
        <Text style={styles.aiHeadline}>{insight.headline}</Text>
        {insight.reasons.map((reason) => (
          <Text key={reason} style={styles.reason}>
            • {reason}
          </Text>
        ))}
        <Text style={styles.coach}>{insight.coachTip}</Text>
        <Text style={styles.iceLabel}>AI icebreakers</Text>
        {insight.icebreakers.map((line) => (
          <View key={line} style={styles.iceRow}>
            <Text style={styles.iceText}>{line}</Text>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <Pressable
          style={styles.pass}
          onPress={() => setIndex((value) => value + 1)}
        >
          <Text style={styles.passText}>Pass</Text>
        </Pressable>
        <Pressable
          style={styles.like}
          onPress={() => {
            setLiked((list) => [...list, profile.id]);
            setIndex((value) => value + 1);
          }}
        >
          <Text style={styles.likeText}>Like</Text>
        </Pressable>
      </View>

      <DiligentBadge />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.void },
  content: { padding: spacing.lg, paddingBottom: 40, gap: spacing.md },
  empty: {
    flex: 1,
    backgroundColor: colors.void,
    justifyContent: "center",
    padding: spacing.lg,
    gap: spacing.md,
  },
  kicker: {
    color: colors.champagne,
    letterSpacing: 2,
    fontSize: 11,
    fontWeight: "700",
  },
  title: {
    color: colors.snow,
    fontSize: 30,
    fontWeight: "800",
  },
  sub: { color: colors.haze, fontSize: 15, lineHeight: 22 },
  card: {
    borderRadius: 28,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
    height: 460,
  },
  photo: { width: "100%", height: "100%" },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-end",
    padding: spacing.lg,
    gap: 6,
  },
  name: { color: colors.snow, fontSize: 28, fontWeight: "800" },
  city: { color: "rgba(245,242,234,0.75)", fontSize: 14 },
  bio: { color: colors.snow, fontSize: 14, lineHeight: 20, marginTop: 4 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 8 },
  chip: {
    borderColor: "rgba(245,242,234,0.25)",
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  chipText: { color: colors.snow, fontSize: 12 },
  aiCard: {
    backgroundColor: colors.elevated,
    borderRadius: 22,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: "rgba(124,156,255,0.35)",
    gap: 8,
  },
  aiHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  aiBadge: {
    color: colors.ai,
    fontWeight: "800",
    letterSpacing: 1.5,
    fontSize: 11,
  },
  score: { color: colors.champagne, fontWeight: "700", fontSize: 14 },
  aiHeadline: { color: colors.snow, fontSize: 18, fontWeight: "700" },
  reason: { color: colors.haze, fontSize: 13, lineHeight: 18 },
  coach: {
    marginTop: 4,
    color: colors.snow,
    fontSize: 13,
    lineHeight: 19,
    backgroundColor: colors.aiSoft,
    padding: 10,
    borderRadius: 12,
  },
  iceLabel: {
    marginTop: 6,
    color: colors.haze,
    fontSize: 11,
    letterSpacing: 1.2,
    fontWeight: "700",
  },
  iceRow: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 10,
  },
  iceText: { color: colors.snow, fontSize: 13, lineHeight: 18 },
  actions: { flexDirection: "row", gap: 12 },
  pass: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 14,
    alignItems: "center",
  },
  passText: { color: colors.snow, fontWeight: "600" },
  like: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: colors.coral,
    paddingVertical: 14,
    alignItems: "center",
  },
  likeText: { color: colors.void, fontWeight: "800" },
});

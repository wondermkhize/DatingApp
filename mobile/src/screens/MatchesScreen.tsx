import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { profiles } from "../data/profiles";
import { generateAiInsight } from "../ai/haloAi";
import { colors, spacing } from "../theme";

export function MatchesScreen() {
  const matches = profiles.slice(0, 3).map((profile) => ({
    profile,
    insight: generateAiInsight(profile),
  }));

  return (
    <View style={styles.root}>
      <Text style={styles.kicker}>MATCHES</Text>
      <Text style={styles.title}>Mutual sparks</Text>
      <FlatList
        data={matches}
        keyExtractor={(item) => item.profile.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable style={styles.row}>
            <Image
              source={{ uri: item.profile.photo }}
              style={styles.avatar}
            />
            <View style={styles.meta}>
              <Text style={styles.name}>
                {item.profile.name}, {item.profile.age}
              </Text>
              <Text style={styles.city}>{item.profile.city}</Text>
              <Text style={styles.score}>
                Halo AI · {item.insight.matchScore}% · {item.insight.headline}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.void,
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.lg,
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
    marginBottom: spacing.md,
  },
  list: { gap: 12, paddingBottom: 40 },
  row: {
    flexDirection: "row",
    gap: 14,
    backgroundColor: colors.elevated,
    borderRadius: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: { width: 72, height: 72, borderRadius: 18 },
  meta: { flex: 1, justifyContent: "center", gap: 3 },
  name: { color: colors.snow, fontSize: 17, fontWeight: "700" },
  city: { color: colors.haze, fontSize: 13 },
  score: { color: colors.ai, fontSize: 12, marginTop: 4 },
});

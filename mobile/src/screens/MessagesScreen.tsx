import { FlatList, StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "../theme";

const threads = [
  {
    id: "1",
    name: "Amina",
    preview: "AI tip used — she loved the market question.",
    time: "2m",
  },
  {
    id: "2",
    name: "Theo",
    preview: "Coffee after the trail? Still thinking…",
    time: "1h",
  },
  {
    id: "3",
    name: "Lerato",
    preview: "Halo AI: suggest a beach walk this weekend.",
    time: "Yesterday",
  },
];

export function MessagesScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.kicker}>MESSAGES</Text>
      <Text style={styles.title}>Chats</Text>
      <Text style={styles.sub}>
        AI coach suggestions appear inline as you talk.
      </Text>
      <FlatList
        data={threads}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.dot} />
            <View style={styles.meta}>
              <View style={styles.top}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
              <Text style={styles.preview}>{item.preview}</Text>
            </View>
          </View>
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
  title: { color: colors.snow, fontSize: 30, fontWeight: "800" },
  sub: { color: colors.haze, marginBottom: spacing.md, marginTop: 4 },
  list: { gap: 10, paddingBottom: 40 },
  row: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: colors.elevated,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.coral,
    marginTop: 6,
  },
  meta: { flex: 1, gap: 4 },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: { color: colors.snow, fontWeight: "700", fontSize: 16 },
  time: { color: colors.haze, fontSize: 12 },
  preview: { color: colors.haze, fontSize: 13, lineHeight: 18 },
});

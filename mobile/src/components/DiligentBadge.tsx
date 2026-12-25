import { Image, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme";

export function DiligentBadge() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>PARTNERED WITH</Text>
      <View style={styles.logoBox}>
        <Image
          source={require("../../assets/diligent-dev.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "flex-start",
    gap: 8,
  },
  label: {
    color: colors.haze,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: "600",
  },
  logoBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  logo: {
    width: 132,
    height: 78,
  },
});

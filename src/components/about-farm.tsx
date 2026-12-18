import { StyleSheet, Text, View } from "react-native";
import { useFarmInfo } from "@/hooks/use-farm-info";

export function AboutFarm() {
  const { name, tagline, about, services } = useFarmInfo();
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">{name}</Text>
      <Text style={styles.tagline}>{tagline}</Text>
      <Text style={styles.body}>{about}</Text>
      {services.map((s) => (
        <Text key={s} style={styles.item}>• {s}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 8 },
  title: { fontSize: 28, fontWeight: "700" },
  tagline: { fontSize: 16, color: "#666" },
  body: { fontSize: 16, lineHeight: 22, marginVertical: 8 },
  item: { fontSize: 15 },
});

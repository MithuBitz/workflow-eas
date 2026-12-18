import { StyleSheet, View } from "react-native";
import { AboutFarm } from "@/components/about-farm";

export default function Index() {
  return (
    <View style={styles.container}>
      <AboutFarm />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
});

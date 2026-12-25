import { StyleSheet, View } from "react-native";
import LogoInt from "../components/ui/LogoInt";
function Screen1() {
  return (
    <View style={styles.container}>
      <LogoInt />
    </View>
  );
}
export default Screen1;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});

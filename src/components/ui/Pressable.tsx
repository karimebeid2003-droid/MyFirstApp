import { Pressable, StyleSheet, Text, View } from "react-native";

function PressableComponent({ title, onPress }) {
  return (
    <View style={styles.container}>
      <Pressable onPress={onPress} />
      <Text style={styles.title}>{title} </Text>
    </View>
  );
}
export default PressableComponent;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F83758",
    position: "absolute",
    top: 500,
    width: "80%",
    height: "8%",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});

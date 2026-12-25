import { StyleSheet, TextInput, View } from "react-native";

function TextInputComponent({ style, icon, ...inputProps }) {
  return (
    <View style={[styles.container, style]}>
      {icon}
      <TextInput style={styles.input} {...inputProps} />
    </View>
  );
}
export default TextInputComponent;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
    height: 55,
    paddingHorizontal: 12,
    gap: 10,
    borderRadius: 10,
    backgroundColor: "#D9D9D9",
  },
  input: {
    flex: 1,
    height: "100%",
    color: "#000",
  },
});

import Ionicons from "@expo/vector-icons/Ionicons";

import { StyleSheet, View } from "react-native";
function Header({ iconName }: { iconName: string }) {
  return (
    <View style={style.container}>
      <Ionicons name={iconName} size={24} color="black" />
    </View>
  );
}
export default Header;
const style = StyleSheet.create({
  container: {
    height: 41,
    width: 41,
    borderRadius: 21,
    backgroundColor: "#88848440",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});

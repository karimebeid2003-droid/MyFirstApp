import { useNavigation } from "@react-navigation/native";
import { useEffect } from "react";
import type { StackNavigationProp } from "@react-navigation/stack";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import LogoInt from "../components/ui/LogoInt";
type RootStackParamList = {
  Stylish: undefined;
  Login: undefined;
  View: undefined;
  Shop: undefined;
};

function Screen1() {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Login");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <LogoInt />
      </TouchableOpacity>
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

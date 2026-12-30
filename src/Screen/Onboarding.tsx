import PressableComponent from "@/components/ui/Pressable";
import { useNavigation } from "@react-navigation/native";
import { Image, StyleSheet, Text, View } from "react-native";

function Onboarding() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/onboarding.jpg")}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <Text style={styles.text1}>You Want</Text>
      <Text style={styles.text2}>Authentic, here </Text>
      <Text style={styles.text3}>you go!</Text>
      <Text style={styles.text4}>Find it here, buy it now!</Text>
      <PressableComponent
        title="Get Started"
        onPress={() => navigation.navigate("Shop")}
        style={styles.getStarted}
      />
    </View>
  );
}
export default Onboarding;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d3b3b",
    justifyContent: "center",
    alignItems: "center",
  },
  getStarted: {
    position: "absolute",
    bottom: 350,
  },
  text1: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FFFFFF",
    position: "absolute",
    alignSelf: "center",
    top: 570,
  },
  text2: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FFFFFF",
    position: "absolute",
    alignSelf: "center",
    top: 600,
  },
  text3: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FFFFFF",
    position: "absolute",
    alignSelf: "center",
    top: 630,
  },
  text4: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#F2F2F2",
    position: "absolute",
    alignSelf: "center",
    top: 700,
  },
});

import PhotoLogo from "@/components/ui/photo";
import PressableComponent from "@/components/ui/Pressable";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";

function Screen3() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <PhotoLogo />
      <Text style={styles.text1}>You Want</Text>
      <Text style={styles.text2}>Authentic, here </Text>
      <Text style={styles.text3}>you go!</Text>
      <Text style={styles.text4}>Find it here, buy it now!</Text>
      <PressableComponent
        title="Get Started"
        onPress={() => navigation.navigate("Shop")}
      />
    </View>
  );
}
export default Screen3;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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

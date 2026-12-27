import IconHandler from "@/components/ui/Icons";
import PressableComponent from "@/components/ui/Pressable";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";
import TextInputComponent from "../components/ui/TextInput";
function Screen2() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.position}>
        <Text style={styles.text}>Welcome</Text>
        <Text style={styles.text}>Back!</Text>
      </View>
      <TextInputComponent
        icon={<Ionicons name="person" size={24} color="black" />}
        placeholder="username or Email"
        style={styles.containerInput1}
      />
      <TextInputComponent
        placeholder="password"
        secureTextEntry={true}
        style={styles.containerInput2}
        icon={<Ionicons name="eye" size={24} color="black" />}
      />
      <Text style={styles.textPass}> Forget Password? </Text>
      <PressableComponent
        title="Login"
        onPress={() => navigation.navigate("View")}
        style={styles.loginButton}
      />
      <IconHandler style={styles.icon} />
      <View style={styles.end}>
        <Text style={styles.textCreate}>Create an Account</Text>
        <Text style={styles.textSign}>Sign Up</Text>
      </View>
    </View>
  );
}
export default Screen2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  position: {
    position: "absolute",
    left: 30,
    top: 70,
  },
  text: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#000000",
  },
  containerInput1: {
    width: "80%",
    height: "8%",
    backgroundColor: "#e2dfdf",
    borderRadius: 12,
    marginBottom: 20,
    position: "absolute",
    top: 250,
    left: 40,
  },
  containerInput2: {
    width: "80%",
    height: "8%",
    backgroundColor: "#e2dfdf",
    borderRadius: 12,
    marginBottom: 20,
    position: "absolute",
    top: 350,
    left: 40,
  },
  textPass: {
    color: "red",
    position: "absolute",
    top: 430,
    right: 40,
  },
  loginButton: {
    position: "absolute",
    top: 460,
  },
  container2: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  textOr: {
    position: "absolute",
    top: 600,

    fontWeight: "bold",
    fontSize: 13,
    color: "#000000",
  },
  icon: {
    position: "absolute",
    top: 650,
  },
  end: {
    position: "absolute",
    top: 750,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  textSign: {
    color: "red",
    marginLeft: 5,
    borderBottomWidth: 1,
    borderBottomColor: "red",
    fontWeight: "bold",
    fontSize: 15,
  },
  textCreate: {
    fontSize: 15,
    color: "#000000",
  },
});

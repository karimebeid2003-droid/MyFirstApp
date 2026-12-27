import {
  Pressable,
  type StyleProp,
  StyleSheet,
  Text,
  type ViewStyle,
} from "react-native";

type PressableComponentProps = {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};

function PressableComponent({
  title,
  onPress,
  style,
}: PressableComponentProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      android_ripple={{ color: "rgba(255, 255, 255, 0.25)" }}
      style={({ pressed }) => [
        styles.container,
        style,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

export default PressableComponent;

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    width: "80%",
    minHeight: 56,
    borderRadius: 12,
    backgroundColor: "#F83758",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  pressed: {
    opacity: 0.85,
  },
  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});

import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import { FlatList, Pressable, StyleSheet } from "react-native";

const CATEGORIES = [
  { id: "watches", icon: "watch-variant" },
  { id: "clothes", icon: "tshirt-crew" },
  { id: "bags", icon: "shopping" },
  { id: "shoes", icon: "shoe-sneaker" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

type Props = {
  selectedId: CategoryId;
  onSelect: (id: CategoryId) => void;
};

export default function CategoryList({ selectedId, onSelect }: Props) {
  return (
    <FlatList
      data={CATEGORIES}
      extraData={selectedId}
      horizontal
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      style={styles.list}
      contentContainerStyle={styles.content}
      renderItem={({ item }) => {
        const isSelected = item.id === selectedId;

        return (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={item.id}
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelect(item.id)}
            style={[styles.item, isSelected && styles.itemSelected]}
          >
            <MaterialDesignIcons
              name={item.icon}
              size={24}
              color={isSelected ? "#FFFFFF" : "#999999"}
            />
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flexGrow: 0,
  },
  content: {
    paddingHorizontal: 20,
    gap: 18,
  },
  item: {
    width: 52,
    height: 52,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#b8b5b5",
    backgroundColor: "#d8d2d2",
    alignItems: "center",
    justifyContent: "center",
  },
  itemSelected: {
    borderColor: "#F07848",
    backgroundColor: "#F07848",
  },
});

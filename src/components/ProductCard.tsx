import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import type { Product } from "../data/shop";

type Props = {
  product: Product;
  width: number;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
};

const formatPrice = (value: number) => `EGP ${value.toLocaleString("en-US")}`;

export default function ProductCard({
  product,
  width,
  isFavorite,
  onToggleFavorite,
}: Props) {
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);

  return (
    <View style={[styles.card, { width }]}>
      <View style={styles.topRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{discount}% OFF</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Favorite"
          accessibilityState={{ selected: isFavorite }}
          hitSlop={10}
          onPress={() => onToggleFavorite(product.id)}
          style={styles.favorite}
        >
          <MaterialDesignIcons
            name="heart"
            size={16}
            color={isFavorite ? "#F07848" : "#C4C4C4"}
          />
        </Pressable>
      </View>

      <Image
        source={{
          uri: product.imageUrl,
          headers: { "User-Agent": "MyFirstApp/1.0 (learning project)" },
        }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.name} numberOfLines={1}>
        {product.name}
      </Text>

      <View style={styles.priceRow}>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <Text style={styles.oldPrice}>{formatPrice(product.oldPrice)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 10, borderRadius: 12, backgroundColor: "#F8F8F8" },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
  },
  badgeText: { fontSize: 11, color: "#333333" },
  favorite: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  image: { width: "100%", height: 100, marginVertical: 8 },
  name: { fontSize: 13, textAlign: "center", color: "#333333" },
  priceRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  price: { fontSize: 14, fontWeight: "700", color: "#000000" },
  oldPrice: {
    fontSize: 11,
    color: "#999999",
    textDecorationLine: "line-through",
  },
});

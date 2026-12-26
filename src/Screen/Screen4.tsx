import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Header from "../components/header";
import CategoryList, { CategoryId } from "../components/Lists";
import ProductCard from "../components/ProductCard";
import PromoList, { Promo } from "../components/ui/card";
import { PRODUCTS } from "../data/shop";

const SIDE_PADDING = 20;
const COLUMN_GAP = 16;

const PROMOS: Promo[] = [
  {
    id: "weekend-orange",
    title: "20% OFF DURING THE\nWEEKEND",
    backgroundColor: "#F07848",
    buttonColor: "#FFFFFF",
    buttonTextColor: "#F07848",
  },
  {
    id: "weekend-blue",
    title: "20% OFF DURING THE\nWEEKEND",
    backgroundColor: "#1383F1",
    buttonColor: "#4CD137",
    buttonTextColor: "#FFFFFF",
  },
];

function Screen4() {
  const [categoryId, setCategoryId] = useState<CategoryId>("watches");
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const cardWidth = (width - SIDE_PADDING * 2 - COLUMN_GAP) / 2;
  const products = PRODUCTS.filter(
    (product) => product.categoryId === categoryId,
  );

  const handlePromoPress = (promo: Promo) => {
    console.log(promo.id);
  };

  const handleSeeAllPress = () => {
    // Navigate to the categories screen
  };

  const toggleFavorite = (id: string) => {
    setFavoriteIds((ids) =>
      ids.includes(id)
        ? ids.filter((favoriteId) => favoriteId !== id)
        : [...ids, id],
    );
  };

  const listHeader = (
    <View>
      <View style={styles.headerRow}>
        <Header iconName="menu" />
        <Header iconName="search" />
      </View>

      <View style={styles.greeting}>
        <Text style={styles.title}>Hello Karim</Text>
        <Text style={styles.subtitle}>Let’s start shopping!</Text>
      </View>

      <PromoList promos={PROMOS} onPressPromo={handlePromoPress} />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Top Categories</Text>
        <Pressable
          accessibilityRole="button"
          hitSlop={10}
          onPress={handleSeeAllPress}
        >
          <Text style={styles.seeAll}>See All</Text>
        </Pressable>
      </View>

      <CategoryList selectedId={categoryId} onSelect={setCategoryId} />
    </View>
  );

  return (
    <FlatList
      data={products}
      extraData={favoriteIds}
      numColumns={2}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingBottom: insets.bottom + 16,
      }}
      columnWrapperStyle={styles.row}
      ListHeaderComponent={listHeader}
      ListEmptyComponent={<Text style={styles.empty}>No products yet</Text>}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          width={cardWidth}
          isFavorite={favoriteIds.includes(item.id)}
          onToggleFavorite={toggleFavorite}
        />
      )}
    />
  );
}

export default Screen4;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  greeting: {
    paddingHorizontal: SIDE_PADDING,
    marginTop: 24,
    marginBottom: 20,
  },
  title: {
    marginBottom: 8,
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
  },
  subtitle: { fontSize: 16, color: "#666666" },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SIDE_PADDING,
    marginTop: 24,
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#000000" },
  seeAll: { fontSize: 14, color: "#F07848" },
  row: { paddingHorizontal: SIDE_PADDING, gap: COLUMN_GAP, marginTop: 16 },
  empty: { marginTop: 32, textAlign: "center", color: "#666666" },
});

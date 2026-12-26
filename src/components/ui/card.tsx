import {
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";

export type Promo = {
  id: string;
  title: string;
  backgroundColor: string;
  buttonColor: string;
  buttonTextColor: string;
};

type PromoListProps = {
  promos: Promo[];
  onPressPromo: (promo: Promo) => void;
};

const CARD_WIDTH = 285;
const CARD_HEIGHT = 130;
const CARD_GAP = 16;
const SIDE_PADDING = 20;

function PromoList({ promos, onPressPromo }: PromoListProps) {
  const { width: screenWidth } = useWindowDimensions();
  const cardWidth = Math.min(CARD_WIDTH, screenWidth - SIDE_PADDING * 2);

  return (
    <FlatList
      data={promos}
      horizontal
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      snapToInterval={cardWidth + CARD_GAP}
      decelerationRate="fast"
      style={styles.list}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
        <View
          style={[
            styles.card,
            { width: cardWidth, backgroundColor: item.backgroundColor },
          ]}
        >
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => onPressPromo(item)}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: item.buttonColor },
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={[styles.buttonText, { color: item.buttonTextColor }]}>
              Get Now
            </Text>
          </Pressable>
        </View>
      )}
    />
  );
}
export default PromoList;
const styles = StyleSheet.create({
  list: {
    flexGrow: 0,
  },
  listContent: {
    paddingHorizontal: SIDE_PADDING,
    gap: CARD_GAP,
  },
  card: {
    height: CARD_HEIGHT,
    borderRadius: 16,
    padding: 16,
    justifyContent: "space-between",
  },
  title: {
    maxWidth: 200,
    color: "#fff",
    fontSize: 18,
    lineHeight: 22,
    fontWeight: "700",
  },
  button: {
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    fontSize: 13,
    fontWeight: "700",
  },
});

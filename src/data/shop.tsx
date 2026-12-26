import type { CategoryId } from "../components/Lists";

export type Product = {
  id: string;
  categoryId: CategoryId;
  name: string;
  price: number;
  oldPrice: number;
  imageUrl: string;
};

const commonsImage = (fileName: string) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=500`;

export const PRODUCTS: Product[] = [
  {
    id: "1",
    categoryId: "watches",
    name: "Redmi Note 4",
    price: 45000,
    oldPrice: 55000,
    imageUrl: commonsImage("Mi Band 4.jpg"),
  },
  {
    id: "2",
    categoryId: "watches",
    name: "Apple Watch - series 6",
    price: 45000,
    oldPrice: 55000,
    imageUrl: commonsImage(
      "Apple Watch S6 (40mm) Gold Aluminum Case + Gold Milanese Loop. (50528057056).jpg",
    ),
  },
  {
    id: "3",
    categoryId: "watches",
    name: "Citizen Watch",
    price: 45000,
    oldPrice: 55000,
    imageUrl: commonsImage("Citizen wristwatch.jpg"),
  },
  {
    id: "4",
    categoryId: "watches",
    name: "Casio W-96H",
    price: 45000,
    oldPrice: 55000,
    imageUrl: commonsImage("Casio W-96H.jpg"),
  },
];

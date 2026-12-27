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
  {
    id: "5",
    categoryId: "clothes",
    name: "Striped Cotton Shirt",
    price: 899,
    oldPrice: 1299,
    imageUrl: commonsImage("Crew Clothing striped shirt.jpg"),
  },
  {
    id: "6",
    categoryId: "clothes",
    name: "Basic Cotton T-Shirt",
    price: 349,
    oldPrice: 499,
    imageUrl: commonsImage("T-shirt (drawing).jpg"),
  },
  {
    id: "7",
    categoryId: "bags",
    name: "Leather Handbag",
    price: 2450,
    oldPrice: 3200,
    imageUrl: commonsImage("Handbag (drawing).jpg"),
  },
  {
    id: "8",
    categoryId: "bags",
    name: "Weekend Backpack",
    price: 1250,
    oldPrice: 1800,
    imageUrl: commonsImage("Backpack small.jpg"),
  },
  {
    id: "9",
    categoryId: "shoes",
    name: "Converse High Top",
    price: 2899,
    oldPrice: 3600,
    imageUrl: commonsImage("Black Converse sneakers.JPG"),
  },
  {
    id: "10",
    categoryId: "shoes",
    name: "Brooks Ghost 14",
    price: 4200,
    oldPrice: 5200,
    imageUrl: commonsImage("Brooks Ghost 14 GTX.jpg"),
  },
];

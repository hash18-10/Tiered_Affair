import type { Category, Product } from "@/types";

/*
 * Product catalogue. To update a product:
 * - price: INR amount per `unitLabel`, or null to show "Price on request"
 * - packSizes: box sizes in pieces; when set, price is per piece
 * - priceNote: extra charge shown with the price (e.g. packaging)
 * - available: false shows "Unavailable" and disables ordering
 * - image: replace the file in public/images/products/ and keep the path
 * Category minimums must be met for each category in the cart before checkout.
 */
export const categories: Category[] = [
  {
    id: "brownies",
    name: "Christmas Brownies",
    number: "01",
    description: "Fudgy, rich brownies dressed up for the festive season.",
    minimum: { unit: "pieces", count: 4 },
  },
  {
    id: "cupcakes",
    name: "Christmas Cupcakes",
    number: "02",
    description: "Soft cupcakes with festive ganache and frosting.",
    minimum: { unit: "pieces", count: 4 },
  },
  {
    id: "cheesecake-boxes",
    name: "Cheesecake Dessert Boxes",
    number: "03",
    description: "Creamy cheesecakes served in gift-ready dessert boxes.",
    minimum: { unit: "boxes", count: 1 },
  },
  {
    id: "biscuits",
    name: "Christmas Biscuits",
    number: "04",
    description: "Homemade biscuits with festive royal icing.",
    minimum: { unit: "pieces", count: 5 },
  },
  {
    id: "chocolates",
    name: "Christmas Chocolates",
    number: "05",
    description: "Assorted homemade chocolates.",
    minimum: { unit: "boxes", count: 1 },
  },
];

const BROWNIE_CUPCAKE_PACKS = [4, 6, 12];

export const products: Product[] = [
  {
    id: "brownie-classic",
    name: "Classic Brownie",
    category: "brownies",
    description: "Dense, fudgy chocolate brownie baked in small batches.",
    image: "/images/products/brownie-classic.jpg",
    price: 60,
    unitLabel: "per piece",
    packSizes: BROWNIE_CUPCAKE_PACKS,
    available: true,
  },
  {
    id: "brownie-nutella",
    name: "Nutella Brownie",
    category: "brownies",
    description: "Chocolate brownie with a generous swirl of Nutella.",
    image: "/images/products/brownie-nutella.jpg",
    price: 65,
    unitLabel: "per piece",
    packSizes: BROWNIE_CUPCAKE_PACKS,
    available: true,
  },
  {
    id: "brownie-nut-shower",
    name: "Nut Shower Brownie",
    category: "brownies",
    description: "Chocolate brownie finished with a crunchy nut topping.",
    image: "/images/products/brownie-nut-shower.jpg",
    price: 65,
    unitLabel: "per piece",
    packSizes: BROWNIE_CUPCAKE_PACKS,
    available: true,
  },
  {
    id: "brownie-oreo",
    name: "Oreo Brownie",
    category: "brownies",
    description: "Chocolate brownie studded with crushed Oreo cookies.",
    image: "/images/products/brownie-oreo.jpg",
    price: 65,
    unitLabel: "per piece",
    packSizes: BROWNIE_CUPCAKE_PACKS,
    available: true,
  },
  {
    id: "brownie-biscoff",
    name: "Biscoff Brownie",
    category: "brownies",
    description: "Chocolate brownie with Biscoff spread and cookie crumbs.",
    image: "/images/products/brownie-biscoff.jpg",
    price: 65,
    unitLabel: "per piece",
    packSizes: BROWNIE_CUPCAKE_PACKS,
    available: true,
  },
  {
    id: "cupcake-ganache",
    name: "Classic Chocolate Ganache",
    category: "cupcakes",
    description: "Chocolate cupcake crowned with silky dark ganache.",
    image: "/images/products/cupcake-ganache.jpg",
    price: 60,
    unitLabel: "per piece",
    packSizes: BROWNIE_CUPCAKE_PACKS,
    available: true,
  },
  {
    id: "cupcake-green-white",
    name: "Christmas Green & White Cream Frosting",
    category: "cupcakes",
    description: "Vanilla cupcake with festive green and white cream frosting.",
    image: "/images/products/cupcake-green-white.jpg",
    price: 60,
    unitLabel: "per piece",
    packSizes: BROWNIE_CUPCAKE_PACKS,
    available: true,
  },
  {
    id: "cupcake-nutella",
    name: "Nutella Cupcakes",
    category: "cupcakes",
    description: "Soft cupcake filled and topped with Nutella.",
    image: "/images/products/cupcake-nutella.jpg",
    price: 60,
    unitLabel: "per piece",
    packSizes: BROWNIE_CUPCAKE_PACKS,
    available: true,
  },
  {
    id: "cupcake-blueberry",
    name: "Blueberry Cupcakes",
    category: "cupcakes",
    description: "Fresh blueberry cupcake with a light cream topping.",
    image: "/images/products/cupcake-blueberry.jpg",
    price: 60,
    unitLabel: "per piece",
    packSizes: BROWNIE_CUPCAKE_PACKS,
    available: true,
  },
  {
    id: "cheesecake-blueberry",
    name: "Blueberry",
    category: "cheesecake-boxes",
    description: "Creamy cheesecake topped with blueberry compote.",
    image: "/images/products/cheesecake-blueberry.jpg",
    price: 45,
    unitLabel: "per box",
    available: true,
  },
  {
    id: "cheesecake-nutella",
    name: "Nutella",
    category: "cheesecake-boxes",
    description: "Creamy cheesecake layered with Nutella.",
    image: "/images/products/cheesecake-nutella.jpg",
    price: 45,
    unitLabel: "per box",
    available: true,
  },
  {
    id: "cheesecake-coffee",
    name: "Coffee",
    category: "cheesecake-boxes",
    description: "Smooth coffee-flavoured cheesecake in a dessert box.",
    image: "/images/products/cheesecake-coffee.jpg",
    price: 45,
    unitLabel: "per box",
    available: true,
  },
  {
    id: "cheesecake-oreo",
    name: "Oreo",
    category: "cheesecake-boxes",
    description: "Cheesecake with an Oreo crust and crumbled cookies.",
    image: "/images/products/cheesecake-oreo.jpg",
    price: 45,
    unitLabel: "per box",
    available: true,
  },
  {
    id: "cheesecake-biscoff",
    name: "Biscoff",
    category: "cheesecake-boxes",
    description: "Cheesecake with a Biscoff base and spread.",
    image: "/images/products/cheesecake-biscoff.jpg",
    price: 50,
    unitLabel: "per box",
    available: true,
  },
  {
    id: "biscuits-homemade",
    name: "Homemade Christmas Biscuits with Festive Royal Icing",
    category: "biscuits",
    description: "Buttery festive biscuits baked fresh and finished with royal icing.",
    image: "/images/products/biscuits-homemade.jpg",
    price: 45,
    unitLabel: "per piece",
    available: true,
  },
  {
    id: "chocolates-assorted",
    name: "Assorted Homemade Chocolates",
    category: "chocolates",
    description: "A mixed selection of homemade festive chocolates.",
    image: "/images/products/chocolates-assorted.jpg",
    price: 75,
    unitLabel: "per box",
    priceNote: "+ packaging",
    available: true,
  },
];

export const christmasCakeNotice =
  "Christmas Cake – Home Trial Only | Not Included in This Year's Menu";

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((category) => category.id === id);
}

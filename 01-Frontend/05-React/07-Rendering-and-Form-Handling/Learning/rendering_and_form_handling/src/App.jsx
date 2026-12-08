import { useState } from "react";
import ProductsCart from "./ProductsCart";


export default function App() {

  const [productData,setProductsData] = useState([
  {
    id: 86,
    name: "Man Short Sleeve Shirt",
    price: 19.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/thumbnail.webp",
  },
  {
    id: 87,
    name: "Men Check Shirt",
    price: 27.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/thumbnail.webp",
  },
  {
    id: 88,
    name: "Nike Air Jordan 1 Red And Black",
    price: 149.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/thumbnail.webp",
  },
  {
    id: 89,
    name: "Nike Baseball Cleats",
    price: 79.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/thumbnail.webp",
  },
  {
    id: 90,
    name: "Puma Future Rider Trainers",
    price: 89.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/thumbnail.webp",
  },
  {
    id: 91,
    name: "Sports Sneakers Off White & Red",
    price: 119.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/thumbnail.webp",
  },
  {
    id: 92,
    name: "Sports Sneakers Off White Red",
    price: 109.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/thumbnail.webp",
  },
  {
    id: 93,
    name: "Brown Leather Belt Watch",
    price: 89.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/thumbnail.webp",
  },
  {
    id: 94,
    name: "Longines Master Collection",
    price: 1499.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/thumbnail.webp",
  },
  {
    id: 95,
    name: "Rolex Cellini Date Black Dial",
    price: 8999.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/thumbnail.webp",
  },
  {
    id: 96,
    name: "Rolex Cellini Moonphase",
    price: 12999.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/thumbnail.webp",
  },
  {
    id: 97,
    name: "Rolex Datejust",
    price: 10999.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/thumbnail.webp",
  },
  {
    id: 98,
    name: "Rolex Submariner Watch",
    price: 13999.99,
    image:
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/thumbnail.webp",
  },
  {
    id: 99,
    name: "Amazon Echo Plus",
    price: 99.99,
    image:
      "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/thumbnail.webp",
  },
  {
    id: 100,
    name: "Apple Airpods",
    price: 129.99,
    image:
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/thumbnail.webp",
  },
  {
    id: 101,
    name: "Apple AirPods Max Silver",
    price: 549.99,
    image:
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/thumbnail.webp",
  },
  {
    id: 102,
    name: "Apple Airpower Wireless Charger",
    price: 79.99,
    image:
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpower-wireless-charger/thumbnail.webp",
  },
  {
    id: 103,
    name: "Apple HomePod Mini Cosmic Grey",
    price: 99.99,
    image:
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-homepod-mini-cosmic-grey/thumbnail.webp",
  },
  {
    id: 104,
    name: "Apple iPhone Charger",
    price: 19.99,
    image:
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-iphone-charger/thumbnail.webp",
  },
  {
    id: 105,
    name: "Apple MagSafe Battery Pack",
    price: 99.99,
    image:
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-magsafe-battery-pack/thumbnail.webp",
  },
]);

const deleteProduct = (id) => {
  let products = productData.filter((elem) => elem.id !== id);
  console.log(id);
  setProductsData(products);
  
  
};

  return (
    <main className="min-h-screen bg-black px-5 py-12 text-zinc-100 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-4xl font-semibold tracking-tight">Products</h1>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productData.map((product) => (
            <ProductsCart
              key={product.id}
              product={product}
              del={deleteProduct}
            />
          ))}
        </ul>
      </div>
    </main>
  );
}

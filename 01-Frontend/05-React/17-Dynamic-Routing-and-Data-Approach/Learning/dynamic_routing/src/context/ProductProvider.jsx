import { useState } from "react";
import { MyProduct } from "./ProductContext";

export const ProductProvider = ({ children }) => {
  const [productsData, setProductsData] = useState([]);
  return (
    <MyProduct.Provider value={{ productsData, setProductsData }}>
      {children}
    </MyProduct.Provider>
  );
};

import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function Products({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/flowers.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log("Error:", err));
  }, []);

  return (
    <div className="products-page">
      <h1>Our Beautiful Bouquets </h1>

      <div className="grid">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;
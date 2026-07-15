import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { getProducts } from "../services/api";

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();

        // Show only first 4 products
        setProducts(data.slice(0, 4));
      } catch (error) {
        console.log("Error loading featured products:", error);
      }
    };

    loadProducts();
  }, []);

  return (
    <section
      id="featured-products"
      className="max-w-7xl mx-auto px-6 py-12"
    >
      <h2 className="text-4xl font-bold text-center mb-3">
        Featured Products
      </h2>

      <p className="text-center text-gray-500 mb-8">
        Discover our most popular fashion items
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
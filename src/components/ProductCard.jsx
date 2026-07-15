import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:-translate-y-3 hover:shadow-2xl transition-all duration-500">

      {/* Image Section */}
      <div className="overflow-hidden relative">
        <span className="absolute top-3 left-3 bg-pink-500 text-white px-3 py-1 rounded-full text-sm z-10">
          {product.category}
        </span>

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover hover:scale-110 transition-transform duration-700"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">
        <h2 className="text-xl font-bold mb-2 dark:text-white">
          {product.name}
        </h2>

        <p className="text-yellow-500 mb-2">
          ⭐ {product.rating}
        </p>

        <p className="text-gray-500 dark:text-gray-300 mb-2">
          Brand: {product.brand}
        </p>

        <p className="text-gray-500 dark:text-gray-300 mb-3">
          Stock: {product.stock}
        </p>

        <p className="text-2xl font-bold text-pink-600 mb-4">
          Rs. {product.price}
        </p>

        <div className="flex gap-3">
          <Link
            to={`/products/${product.id}`}
            className="flex-1"
          >
            <button className="w-full py-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 transition">
              Details
            </button>
          </Link>

          <button
            onClick={() => addToCart(product)}
            className="flex-1 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:scale-105 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
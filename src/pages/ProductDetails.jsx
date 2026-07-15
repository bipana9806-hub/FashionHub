import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) {
    return <p className="p-6">Loading product...</p>;
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-96 object-cover rounded-lg"
        />
        <div>
  <h1 className="text-3xl font-bold mb-4">
    {product.name}
  </h1>

  <p className="text-gray-500 mb-2">
    Category: {product.category}
  </p>

  <p className="text-gray-500 mb-2">
    Brand: {product.brand}
  </p>

  <p className="text-yellow-500 mb-2">
    ⭐ Rating: {product.rating}
  </p>

  <p
    className={`mb-2 ${
      product.stock > 0
        ? "text-green-600"
        : "text-red-600"
    }`}
  >
    {product.stock > 0
      ? `📦 ${product.stock} available`
      : "Out of Stock"}
  </p>

  <p className="text-2xl font-bold mb-4">
    Rs {product.price}
  </p>

  <p className="mb-6">
    {product.description}
  </p>

  <button className="bg-black text-white px-6 py-3 rounded-lg">
    Add to Cart
  </button>
</div>
      </div>
    </div>
  );
}
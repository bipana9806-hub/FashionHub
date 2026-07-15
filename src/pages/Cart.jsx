import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-3xl font-bold">
          Your Cart is Empty 🛒
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Shopping Cart
      </h1>

      {cartItems.map((item) => (
        <div
          key={item.id}
          className="flex flex-col md:flex-row items-center justify-between bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg mb-6"
        >
          {/* Product Info */}
          <div className="flex items-center gap-4">
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 object-cover rounded-xl"
            />

            <div>
              <h2 className="text-xl font-bold">
                {item.name}
              </h2>

              <p className="text-gray-500">
                Rs. {item.price}
              </p>
            </div>
          </div>

          {/* Quantity Controls */}
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <button
              onClick={() =>
                decreaseQuantity(item.id)
              }
              className="bg-gray-300 px-4 py-2 rounded-full"
            >
              -
            </button>

            <span className="text-xl font-bold">
              {item.quantity}
            </span>

            <button
              onClick={() =>
                increaseQuantity(item.id)
              }
              className="bg-gray-300 px-4 py-2 rounded-full"
            >
              +
            </button>
          </div>

          {/* Item Total */}
          <div className="mt-4 md:mt-0">
            <p className="font-bold text-lg">
              Rs. {item.price * item.quantity}
            </p>
          </div>

          {/* Remove Button */}
          <button
            onClick={() =>
              removeFromCart(item.id)
            }
            className="mt-4 md:mt-0 bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600"
          >
            Remove
          </button>
        </div>
      ))}

      {/* Cart Summary */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-lg mt-8 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Total: Rs. {totalPrice}
        </h2>

        <Link to="/checkout">
          <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full hover:scale-105 transition">
            Proceed to Checkout
          </button>
        </Link>
      </div>
    </div>
  );
}
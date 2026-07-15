import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <div className="bg-white dark:bg-gray-800 shadow-xl rounded-3xl p-10 max-w-xl">
        <h1 className="text-7xl mb-4">🎉</h1>

        <h2 className="text-4xl font-bold mb-4">
          Order Placed Successfully!
        </h2>

        <p className="text-gray-500 dark:text-gray-300 mb-8">
          Thank you for shopping with FashionHub.
          Your order has been received and is being processed.
        </p>

        <Link to="/">
          <button className="px-8 py-3 rounded-full text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-105 transition">
            Continue Shopping
          </button>
        </Link>
      </div>
    </div>
  );
}
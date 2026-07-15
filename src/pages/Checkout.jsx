import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cartItems, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    city: "",
  });

  const [paymentMethod, setPaymentMethod] =
    useState("Cash on Delivery");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Calculate Total Price
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.address ||
      !formData.phone ||
      !formData.city
    ) {
      alert("Please fill all the fields.");
      return;
    }

    // Get previous orders
    const orders =
      JSON.parse(localStorage.getItem("orders")) || [];

    // Create new order
    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),

      customer: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      city: formData.city,

      paymentMethod,

      items: cartItems,

      total,

      status: "Confirmed",
    };

    // Save Order
    orders.push(newOrder);

    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );

    // Clear Cart
    clearCart();

    alert(
      `Order placed successfully!\nPayment Method: ${paymentMethod}`
    );

    navigate("/order-success");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      <h1 className="text-5xl font-bold text-center mb-12 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
        Checkout
      </h1>

      <div className="grid lg:grid-cols-2 gap-10">

        {/* Shipping Information */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-xl rounded-3xl p-8"
        >
          <h2 className="text-2xl font-bold mb-6">
            Shipping Information
          </h2>

          <div className="space-y-5">

            <div>
              <label className="block font-semibold mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-pink-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-pink-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-pink-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                City
              </label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-pink-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Address
              </label>

              <textarea
                rows="4"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-pink-500 outline-none"
              />
            </div>

            {/* Payment Method */}
            <div>

              <h3 className="text-xl font-bold mb-4">
                Payment Method
              </h3>

              <div className="space-y-3">

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    value="Cash on Delivery"
                    checked={
                      paymentMethod ===
                      "Cash on Delivery"
                    }
                    onChange={(e) =>
                      setPaymentMethod(e.target.value)
                    }
                  />
                  Cash on Delivery
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    value="eSewa"
                    checked={paymentMethod === "eSewa"}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value)
                    }
                  />
                  eSewa
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    value="Khalti"
                    checked={paymentMethod === "Khalti"}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value)
                    }
                  />
                  Khalti
                </label>

              </div>

            </div>

            <button
              type="submit"
              className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold hover:scale-105 transition duration-300"
            >
              Place Order
            </button>

          </div>

        </form>

        {/* Order Summary */}
        <div className="bg-white shadow-xl rounded-3xl p-8 h-fit">

          <h2 className="text-2xl font-bold mb-6">
            Order Summary
          </h2>

          {cartItems.length === 0 ? (
            <p className="text-gray-500">
              Your cart is empty.
            </p>
          ) : (
            <>
              <div className="space-y-5">

                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center border-b pb-4"
                  >

                    <div>
                      <h3 className="font-semibold">
                        {item.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="font-bold text-pink-600">
                      Rs. {item.price * item.quantity}
                    </p>

                  </div>
                ))}

              </div>

              <div className="border-t mt-8 pt-6 flex justify-between text-2xl font-bold">

                <span>Total</span>

                <span className="text-pink-600">
                  Rs. {total}
                </span>

              </div>
            </>
          )}

        </div>

      </div>

    </div>
  );
}
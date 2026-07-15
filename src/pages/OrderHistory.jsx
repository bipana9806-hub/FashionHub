import { useEffect, useState } from "react";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    setOrders(savedOrders);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      <h1 className="text-5xl font-bold text-center mb-3 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
        Order History
      </h1>

      <p className="text-center text-gray-500 mb-10">
        View all your previous orders.
      </p>

      {orders.length === 0 ? (
        <div className="text-center bg-white shadow-lg rounded-3xl p-12">
          <h2 className="text-2xl font-bold mb-3">
            No Orders Yet
          </h2>

          <p className="text-gray-500">
            Place your first order to see it here.
          </p>
        </div>
      ) : (
        <div className="space-y-8">

          {orders.map((order) => (

            <div
              key={order.id}
              className="bg-white shadow-xl rounded-3xl p-8 border border-gray-200"
            >

              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between mb-6">

                <div>
                  <h2 className="text-2xl font-bold">
                    Order #{order.id}
                  </h2>

                  <p className="text-gray-500">
                    {order.date}
                  </p>
                </div>

                <div className="mt-4 md:mt-0">
                  <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                    {order.status}
                  </span>
                </div>

              </div>

              {/* Customer Details */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">

                <div>
                  <p>
                    <strong>Name:</strong>{" "}
                    {order.customer}
                  </p>

                  <p>
                    <strong>Email:</strong>{" "}
                    {order.email}
                  </p>

                  <p>
                    <strong>Phone:</strong>{" "}
                    {order.phone}
                  </p>
                </div>

                <div>
                  <p>
                    <strong>City:</strong>{" "}
                    {order.city}
                  </p>

                  <p>
                    <strong>Payment:</strong>{" "}
                    {order.paymentMethod}
                  </p>
                </div>

              </div>

              {/* Products */}
              <div className="border-t pt-5">

                <h3 className="text-xl font-bold mb-4">
                  Ordered Items
                </h3>

                {order.items.map((item) => (

                  <div
                    key={item.id}
                    className="flex justify-between border-b py-3"
                  >

                    <div>
                      <h4 className="font-semibold">
                        {item.name}
                      </h4>

                      <p className="text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold text-pink-600">
                      Rs. {item.price * item.quantity}
                    </p>

                  </div>

                ))}

              </div>

              {/* Total */}
              <div className="flex justify-between items-center mt-6 pt-6 border-t">

                <h3 className="text-2xl font-bold">
                  Total
                </h3>

                <h3 className="text-3xl font-bold text-pink-600">
                  Rs. {order.total}
                </h3>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}
import React, { useEffect, useState } from "react";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
    setLoading(false);
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center text-gray-500">
          <p>No orders yet</p>
          <p className="text-sm">Start shopping to see your orders here</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl shadow-md p-5">
              
              <div className="flex justify-between items-center mb-3">
                <div>
                  <p className="font-semibold">Order ID: {order.id}</p>
                  <p className="text-sm text-gray-500">
                    Date: {new Date(order.date).toLocaleDateString()}
                  </p>
                </div>

                <span className={`px-3 py-1 rounded-full text-sm ${getStatusStyle(order.status)}`}>
                  {order.status}
                </span>
              </div>

              <div className="border-t pt-3">
                {order.items.map((item, index) => (
                  <p key={index}>
                    {item.name} × {item.qty}
                  </p>
                ))}
              </div>

              <div className="mt-3 flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{order.total}</span>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
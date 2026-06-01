import React from "react";

import { Eye, Trash2, } from "lucide-react";

export default function OrdersTable({
  filteredOrders,
  handleDelete,
}) {

  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50 border-b">

            <tr className="text-left text-gray-600">

              <th className="p-4">Order ID</th>

              <th className="p-4">Customer</th>

              <th className="p-4">Product</th>

              <th className="p-4">Amount</th>

              <th className="p-4">Date</th>

              <th className="p-4">Status</th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>
          </thead>

          <tbody>

            {filteredOrders.length > 0 ? (

              filteredOrders.map((order) => (

                <tr
                  key={order.id}
                  className="border-b hover:bg-gray-50 transition"
                >

                  <td className="p-4 font-semibold">
                    #{order.id}
                  </td>

                  <td className="p-4">
                    {order.customer}
                  </td>

                  <td className="p-4">
                    {order.product}
                  </td>

                  <td className="p-4 font-semibold">
                    ₹{order.amount}
                  </td>

                  <td className="p-4">
                    {order.date}
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-600"
                          : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      {order.status}
                    </span>

                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-3">

                      <button className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition">

                        <Eye size={18} />

                      </button>

                      <button
                        onClick={() =>
                          handleDelete(order.id)
                        }
                        className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
                      >

                        <Trash2 size={18} />

                      </button>

                    </div>

                  </td>

                </tr>
              ))

            ) : (

              <tr>

                <td
                  colSpan="7"
                  className="text-center py-10 text-gray-500"
                >
                  No Orders Found
                </td>

              </tr>
            )}

          </tbody>
        </table>
      </div>
    </div>
  );
}
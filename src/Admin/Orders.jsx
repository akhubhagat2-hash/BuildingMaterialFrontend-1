import React, { useEffect, useState } from "react";
import { Eye, Pencil, Trash2, Search, Filter,} from "lucide-react";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    fetch("/data/customer.json")
      .then((res) => res.json())
      .then((data) => {
        setOrders(data.orders);
      })
      .catch((err) => console.log(err));
  }, []);

  // FILTER ORDERS
  const filteredOrders = orders.filter((order) => {
  const matchesSearch = order.customer
    ?.toLowerCase()
    .includes(search.toLowerCase());

  const matchesStatus =
    statusFilter === "All"
      ? true
      : order.status === statusFilter;

  return matchesSearch && matchesStatus;
});

  // STATUS COLORS
  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-600";

      case "Pending":
        return "bg-yellow-100 text-yellow-600";

      case "Cancelled":
        return "bg-red-100 text-red-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Orders Management
          </h1>

          <p className="text-gray-500 mt-1">
            Manage all customer orders
          </p>
        </div>

        {/* SEARCH */}
        <div className="flex items-center bg-white px-4 py-3 rounded-xl shadow w-full md:w-80">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none ml-3 bg-transparent"
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-3xl shadow overflow-hidden">

        {/* TOP BAR */}
        <div className="flex items-center justify-between p-5 border-b">

          <h2 className="text-xl font-bold text-gray-800">
            Recent Orders
          </h2>

          <p className="text-sm text-gray-500 mt-1">
           Filter: {statusFilter}
          </p>

          <div className="relative">
  <button
    onClick={() => setShowFilter(!showFilter)}
    className="flex items-center gap-2 px-4 py-2 rounded-xl border hover:bg-gray-100 transition"
  >
    <Filter size={18} />
    Filter
  </button>

  {showFilter && (
    <div className="absolute right-0 mt-2 w-48 bg-white border rounded-xl shadow-lg z-50">
      <button
        onClick={() => {
          setStatusFilter("All");
          setShowFilter(false);
        }}
        className="w-full text-left px-4 py-3 hover:bg-gray-100"
      >
        All Orders
      </button>

      <button
        onClick={() => {
          setStatusFilter("Pending");
          setShowFilter(false);
        }}
        className="w-full text-left px-4 py-3 hover:bg-gray-100"
      >
        Pending
      </button>

      <button
        onClick={() => {
          setStatusFilter("Delivered");
          setShowFilter(false);
        }}
        className="w-full text-left px-4 py-3 hover:bg-gray-100"
      >
        Delivered
      </button>

      <button
        onClick={() => {
          setStatusFilter("Cancelled");
          setShowFilter(false);
        }}
        className="w-full text-left px-4 py-3 hover:bg-gray-100"
      >
        Cancelled
      </button>
    </div>
  )}
</div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px]">

            <thead className="bg-gray-50">
              <tr className="text-left text-gray-500 text-sm">

                <th className="p-5 font-semibold">
                  Order ID
                </th>

                <th className="p-5 font-semibold">
                  Customer
                </th>

                <th className="p-5 font-semibold">
                  Product
                </th>

                <th className="p-5 font-semibold">
                  Amount
                </th>

                <th className="p-5 font-semibold">
                  Date
                </th>

                <th className="p-5 font-semibold">
                  Status
                </th>

                <th className="p-5 font-semibold text-center">
                  Actions
                </th>

              </tr>
            </thead>

            <tbody>

              {filteredOrders.map((order, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50 transition"
                >

                  <td className="p-5 font-semibold text-gray-700">
                    #{order.id}
                  </td>

                  <td className="p-5">
                    <div className="flex items-center gap-3">

                      <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                        {order.customer?.charAt(0)}
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {order.customer}
                        </h3>

                        <p className="text-sm text-gray-500">
                          customer@email.com
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="p-5 text-gray-600">
                    {order.product}
                  </td>

                  <td className="p-5 font-semibold text-gray-800">
                    ₹{order.amount}
                  </td>

                  <td className="p-5 text-gray-500">
                    {order.date}
                  </td>

                  <td className="p-5">
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td className="p-5">
                    <div className="flex items-center justify-center gap-3">

                      <button className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center hover:scale-105 transition">
                        <Eye size={18} />
                      </button>

                      <button className="w-10 h-10 rounded-xl bg-yellow-100 text-yellow-600 flex items-center justify-center hover:scale-105 transition">
                        <Pencil size={18} />
                      </button>

                      <button className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center hover:scale-105 transition">
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
}
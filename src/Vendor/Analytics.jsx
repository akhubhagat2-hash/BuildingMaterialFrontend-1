import React, { useEffect, useState } from "react";

import {
  IndianRupee,
  ShoppingBag,
  Package,
  Users,
  TrendingUp,
} from "lucide-react";

import axios from "axios";

export default function Analytics() {

  const [stats, setStats] = useState({
    revenue: 0,
    orders: 0,
    products: 0,
    customers: 0,
  });

  const [recentSales, setRecentSales] = useState([]);

  // ================= FETCH DATA =================
  useEffect(() => {

    fetchAnalytics();

  }, []);

  const fetchAnalytics = async () => {

    try {

      // Orders API
      const ordersRes = await axios.get(
        "http://localhost:3000/orders"
      );

      // Products API
      const productsRes = await axios.get(
        "http://localhost:3000/products"
      );

      // Users API
      const usersRes = await axios.get(
        "http://localhost:3000/users"
      );

      const orders = ordersRes.data;

      const products = productsRes.data;

      const users = usersRes.data;

      // ================= TOTAL REVENUE =================
      const totalRevenue = orders.reduce(
        (acc, item) => acc + item.amount,
        0
      );

      // ================= STATS =================
      setStats({
        revenue: totalRevenue,
        orders: orders.length,
        products: products.length,
        customers: users.length,
      });

      // ================= RECENT SALES =================
      setRecentSales(orders.slice(0, 5));

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* ================= HEADER ================= */}
      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-800">
          Vendor Analytics
        </h1>

        <p className="text-gray-500 mt-1">
          Sales & performance overview
        </p>

      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Revenue */}
        <div className="bg-white rounded-2xl shadow p-6">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm">
                Total Revenue
              </p>

              <h2 className="text-3xl font-bold mt-2">
                ₹{stats.revenue}
              </h2>

            </div>

            <div className="bg-green-100 text-green-600 p-4 rounded-2xl">

              <IndianRupee size={30} />

            </div>

          </div>
        </div>

        {/* Orders */}
        <div className="bg-white rounded-2xl shadow p-6">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm">
                Total Orders
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {stats.orders}
              </h2>

            </div>

            <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl">

              <ShoppingBag size={30} />

            </div>

          </div>
        </div>

        {/* Products */}
        <div className="bg-white rounded-2xl shadow p-6">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm">
                Total Products
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {stats.products}
              </h2>

            </div>

            <div className="bg-purple-100 text-purple-600 p-4 rounded-2xl">

              <Package size={30} />

            </div>

          </div>
        </div>

        {/* Customers */}
        <div className="bg-white rounded-2xl shadow p-6">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 text-sm">
                Customers
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {stats.customers}
              </h2>

            </div>

            <div className="bg-orange-100 text-orange-600 p-4 rounded-2xl">

              <Users size={30} />

            </div>

          </div>
        </div>

      </div>

      {/* ================= SALES OVERVIEW ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

        {/* Sales Table */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow p-6">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-xl font-semibold text-gray-800">
              Recent Sales
            </h2>

            <div className="flex items-center gap-2 text-green-600">

              <TrendingUp size={18} />

              <span className="font-medium">
                +18% Growth
              </span>

            </div>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b text-left text-gray-500">

                  <th className="pb-4">
                    Order ID
                  </th>

                  <th className="pb-4">
                    Customer
                  </th>

                  <th className="pb-4">
                    Product
                  </th>

                  <th className="pb-4">
                    Amount
                  </th>

                  <th className="pb-4">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {recentSales.map((item) => (

                  <tr
                    key={item.id}
                    className="border-b hover:bg-gray-50 transition"
                  >

                    <td className="py-4 font-semibold">
                      #{item.id}
                    </td>

                    <td>
                      {item.customer}
                    </td>

                    <td>
                      {item.product}
                    </td>

                    <td className="font-semibold">
                      ₹{item.amount}
                    </td>

                    <td>

                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          item.status === "Delivered"
                            ? "bg-green-100 text-green-600"
                            : item.status === "Pending"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {item.status}
                      </span>

                    </td>

                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        </div>

        {/* Revenue Card */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl shadow p-6">

          <p className="text-sm opacity-80">
            Monthly Revenue
          </p>

          <h2 className="text-4xl font-bold mt-4">
            ₹{stats.revenue}
          </h2>

          <div className="mt-6">

            <div className="flex justify-between text-sm mb-2">

              <span>Target</span>

              <span>75%</span>

            </div>

            <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">

              <div className="w-3/4 h-full bg-white rounded-full"></div>

            </div>

          </div>

          <div className="mt-8 flex items-center gap-2 text-green-200">

            <TrendingUp size={20} />

            <span>
              Revenue increasing steadily
            </span>

          </div>
        </div>

      </div>
    </div>
  );
}
import React, { useEffect, useState } from "react";
import { ShoppingBag, Package, Users, IndianRupee, TrendingUp, Bell, Star,} from "lucide-react";

import axios from "axios";

export default function Dashboard() {

  const [stats, setStats] = useState({
    sales: 0,
    orders: 0,
    products: 0,
    customers: 0,
  });

  const [orders, setOrders] = useState([]);

  const [topProduct, setTopProduct] = useState(null);

  const [notifications, setNotifications] = useState([]);

  // ================= FETCH DATA =================
  useEffect(() => {

    fetchDashboardData();

  }, []);

  const fetchDashboardData = async () => {

    try {

      // Example APIs
      const salesRes = await axios.get(
        "http://localhost:3000/orders"
      );

      const productsRes = await axios.get(
        "http://localhost:3000/products"
      );

      const usersRes = await axios.get(
        "http://localhost:3000/users"
      );

      // ================= ORDERS =================
      const allOrders = salesRes.data;

      setOrders(allOrders.slice(0, 5));

      // ================= PRODUCTS =================
      const allProducts = productsRes.data;

      // ================= USERS =================
      const allUsers = usersRes.data;

      // ================= TOTAL SALES =================
      const totalSales = allOrders.reduce(
        (acc, item) => acc + item.amount,
        0
      );

      // ================= STATS =================
      setStats({
        sales: totalSales,
        orders: allOrders.length,
        products: allProducts.length,
        customers: allUsers.length,
      });

      // ================= TOP PRODUCT =================
      setTopProduct(allProducts[0]);

      // ================= NOTIFICATIONS =================
      setNotifications([
        "New order received",
        "Product stock low",
        "New customer review",
      ]);

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Vendor Dashboard
          </h1>

          <p className="text-gray-500 mt-1">
            Welcome back 👋
          </p>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl shadow-lg">
          + Add Product
        </button>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {/* Sales */}
        <div className="bg-white rounded-2xl p-5 shadow">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Total Sales
              </p>

              <h2 className="text-2xl font-bold mt-2">
                ₹{stats.sales}
              </h2>
            </div>

            <div className="bg-green-100 text-green-600 p-4 rounded-2xl">
              <IndianRupee size={28} />
            </div>

          </div>
        </div>

        {/* Orders */}
        <div className="bg-white rounded-2xl p-5 shadow">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Orders
              </p>

              <h2 className="text-2xl font-bold mt-2">
                {stats.orders}
              </h2>
            </div>

            <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl">
              <ShoppingBag size={28} />
            </div>

          </div>
        </div>

        {/* Products */}
        <div className="bg-white rounded-2xl p-5 shadow">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Products
              </p>

              <h2 className="text-2xl font-bold mt-2">
                {stats.products}
              </h2>
            </div>

            <div className="bg-purple-100 text-purple-600 p-4 rounded-2xl">
              <Package size={28} />
            </div>

          </div>
        </div>

        {/* Customers */}
        <div className="bg-white rounded-2xl p-5 shadow">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">
                Customers
              </p>

              <h2 className="text-2xl font-bold mt-2">
                {stats.customers}
              </h2>
            </div>

            <div className="bg-orange-100 text-orange-600 p-4 rounded-2xl">
              <Users size={28} />
            </div>

          </div>
        </div>

      </div>

      {/* ================= MAIN SECTION ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

        {/* Recent Orders */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow p-6">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-xl font-semibold text-gray-800">
              Recent Orders
            </h2>

            <button className="text-blue-600 hover:underline">
              View All
            </button>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="border-b text-left text-gray-500">

                  <th className="pb-3">Order ID</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Status</th>

                </tr>
              </thead>

              <tbody>

                {orders.map((order) => (

                  <tr
                    key={order.id}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="py-4">
                      #{order.id}
                    </td>

                    <td>
                      {order.customer}
                    </td>

                    <td>
                      ₹{order.amount}
                    </td>

                    <td>

                      <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                        {order.status}
                      </span>

                    </td>

                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side */}
        <div className="space-y-6">

          {/* Revenue */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-6 shadow">

            <p className="text-sm opacity-80">
              Monthly Revenue
            </p>

            <h2 className="text-3xl font-bold mt-2">
              ₹{stats.sales}
            </h2>

            <div className="flex items-center gap-2 mt-3 text-green-200">

              <TrendingUp size={18} />

              <span>
                +18% this month
              </span>

            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-2xl shadow p-6">

            <div className="flex items-center gap-2 mb-5">

              <Bell className="text-blue-600" />

              <h2 className="text-lg font-semibold text-gray-800">
                Notifications
              </h2>

            </div>

            <div className="space-y-4 text-sm">

              {notifications.map((item, index) => (

                <div
                  key={index}
                  className="border-b pb-3"
                >
                  {item}
                </div>

              ))}

            </div>
          </div>

          {/* Top Product */}
          {topProduct && (

            <div className="bg-white rounded-2xl shadow p-6">

              <div className="flex items-center gap-2 mb-4">

                <Star className="text-yellow-500" />

                <h2 className="text-lg font-semibold text-gray-800">
                  Top Product
                </h2>

              </div>

              <div className="flex items-center gap-4">

                <img
                  src={topProduct.image}
                  alt={topProduct.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />

                <div>

                  <h3 className="font-semibold text-gray-800">
                    {topProduct.name}
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    ₹{topProduct.price}
                  </p>

                </div>

              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
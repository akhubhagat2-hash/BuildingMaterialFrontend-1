import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";

import { Package, ShoppingCart, Users, IndianRupee, Layers, Store, Clock3,} from "lucide-react";
import AdvancedCharts from "./AdvancedCharts";

export default function Dashboard() {

  const [stats, setStats] = useState(null);

  useEffect(() => {

    fetch("/data/dashboardData.json")
      .then((res) => res.json())

      .then((data) => {

        const statsData = {

          products: data.products.length,

          orders: data.orders.length,

          users: data.users.length,

          revenue: data.orders.reduce(
            (total, item) => total + item.amount, 0 ),

          categories: data.categories.length,

          vendors: data.vendors.length,

          pendingOrders: data.orders.filter(
            (item) => item.status === "Pending"
          ).length,
        };

        setStats(statsData);

      })

      .catch((error) => {
        console.log(error);
      });

  }, []);

  if (!stats) {
    return (
      <h1 className="text-center mt-10 text-2xl font-bold">
        Loading...
      </h1>
    );
  }

  // STATS ARRAY
  const dashboardStats = [
    {
      title: "Products",
      value: stats.products,
      icon: <Package size={28} />,
      color: "bg-blue-100 text-blue-600",
    },

    {
      title: "Orders",
      value: stats.orders,
      icon: <ShoppingCart size={28} />,
      color: "bg-green-100 text-green-600",
    },

    {
      title: "Users",
      value: stats.users,
      icon: <Users size={28} />,
      color: "bg-purple-100 text-purple-600",
    },

    {
      title: "Revenue",
      value: `₹${stats.revenue}`,
      icon: <IndianRupee size={28} />,
      color: "bg-yellow-100 text-yellow-600",
    },

    {
      title: "Categories",
      value: stats.categories,
      icon: <Layers size={28} />,
      color: "bg-pink-100 text-pink-600",
    },

    {
      title: "Vendors",
      value: stats.vendors,
      icon: <Store size={28} />,
      color: "bg-orange-100 text-orange-600",
    },

    {
      title: "Pending Orders",
      value: stats.pendingOrders,
      icon: <Clock3 size={28} />,
      color: "bg-red-100 text-red-600",
    },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        Admin Dashboard
      </h1>

       
      {/* TOP STATS */}
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

  {dashboardStats.map((item, index) => (
    <div
      key={index}
      className="bg-white rounded-2xl shadow p-6 flex items-center justify-between hover:shadow-lg transition"
    >
      <div>
        <h3 className="text-gray-500 text-sm">
          {item.title}
        </h3>

        <h1 className="text-3xl font-bold mt-2 text-gray-800">
          {item.value}
        </h1>
      </div>

      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center ${item.color}`}
      >
        {item.icon}
      </div>
    </div>
  ))}

</div>

<AdvancedCharts/>      

    </div>
  );
}
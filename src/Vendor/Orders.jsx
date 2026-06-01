import React, { useEffect, useState } from "react";

import axios from "axios";

import { Eye, Trash2, Search,} from "lucide-react";

import { toast } from "react-toastify";
import Table from "./Tables/ProductsTable";
import OrdersTable from "./Tables/OrdersTable";

export default function Orders() {

  const [orders, setOrders] = useState([]);

  const [search, setSearch] = useState("");

  // ================= FETCH ORDERS =================
  useEffect(() => {

    fetchOrders();

  }, []);

  const fetchOrders = async () => {

    try {

      const res = await axios.get(
        "http://localhost:3000/orders"
      );

      setOrders(res.data);

    } catch (error) {

      console.log(error);

      toast.error("Failed to load orders");

    }
  };

  // ================= DELETE ORDER =================
  const handleDelete = async (id) => {

    try {

      await axios.delete(
        `http://localhost:3000/orders/${id}`
      );

      setOrders(
        orders.filter((item) => item.id !== id)
      );

      toast.success("Order Deleted");

    } catch (error) {

      console.log(error);

      toast.error("Delete Failed");

    }
  };

  // ================= SEARCH FILTER =================
  const filteredOrders = orders.filter((item) =>
    item.customer.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-3xl font-bold text-gray-800">
            Vendor Orders
          </h1>

          <p className="text-gray-500 mt-1">
            Manage customer orders
          </p>

        </div>
      </div>

      {/* ================= SEARCH ================= */}
      <div className="bg-white rounded-2xl shadow p-4 mb-6">

        <div className="flex items-center bg-gray-100 rounded-xl px-4 py-3">

          <Search size={20} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search customer..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="bg-transparent outline-none px-3 w-full"
          />

        </div>
      </div>

      {/* ================= TABLE ================= */}
      <OrdersTable
        filteredOrders={filteredOrders}
        handleDelete={handleDelete}
      />
    </div>
  );
}
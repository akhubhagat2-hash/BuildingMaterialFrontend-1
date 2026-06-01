import React, { useEffect, useState } from "react";

import axios from "axios";

import { Search, Eye, Trash2, Mail, Phone, User,} from "lucide-react";

import { toast } from "react-toastify";
import CustomersTable from "./Tables/CustomersTable";

export default function Customers() {

  const [customers, setCustomers] = useState([]);

  const [search, setSearch] = useState("");

  // ================= FETCH CUSTOMERS =================
  useEffect(() => {

    fetchCustomers();

  }, []);

  const fetchCustomers = async () => {

    try {

      const res = await axios.get(
        "http://localhost:3000/users"
      );

      setCustomers(res.data);

    } catch (error) {

      console.log(error);

      toast.error("Failed to load customers");

    }
  };

  // ================= DELETE CUSTOMER =================
  const handleDelete = async (id) => {

    try {

      await axios.delete(
        `http://localhost:3000/users/${id}`
      );

      setCustomers(
        customers.filter((item) => item.id !== id)
      );

      toast.success("Customer Deleted");

    } catch (error) {

      console.log(error);

      toast.error("Delete Failed");

    }
  };

  // ================= SEARCH FILTER =================
  const filteredCustomers = customers.filter((item) =>
    item.name.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-3xl font-bold text-gray-800">
            Customers
          </h1>

          <p className="text-gray-500 mt-1">
            Manage all customer details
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

      {/* ================= CUSTOMER TABLE ================= */}
     <CustomersTable
       filteredCustomers={filteredCustomers}
       handleDelete={handleDelete}
     />
    </div>
  );
}
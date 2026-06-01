import React, { useEffect, useState } from "react";

import { Edit, Trash2, Plus, Search,} from "lucide-react";

import axios from "axios";

import { toast } from "react-toastify";
import ProductsTable from "./Tables/ProductsTable";

export default function VendorProducts() {

  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");

  // ================= FETCH PRODUCTS =================
  useEffect(() => {

    fetchProducts();

  }, []);

  const fetchProducts = async () => {

    try {

      const res = await axios.get(
        "http://localhost:3000/products"
      );

      setProducts(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // ================= DELETE PRODUCT =================
  const handleDelete = async (id) => {

    try {

      await axios.delete(
        `http://localhost:3000/products/${id}`
      );

      setProducts(
        products.filter((item) => item.id !== id)
      );

      toast.success("Product Deleted");

    } catch (error) {

      console.log(error);

      toast.error("Delete Failed");

    }
  };

  // ================= SEARCH FILTER =================
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>

          <h1 className="text-3xl font-bold text-gray-800">
            Vendor Products
          </h1>

          <p className="text-gray-500 mt-1">
            Manage your products here
          </p>

        </div>

        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl shadow-lg transition">

          <Plus size={20} />

          Add Product

        </button>
      </div>

      {/* ================= SEARCH ================= */}
      <div className="bg-white rounded-2xl shadow p-4 mb-6">

        <div className="flex items-center bg-gray-100 rounded-xl px-4 py-3">

          <Search size={20} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="bg-transparent outline-none px-3 w-full"
          />

        </div>
      </div>

      {/* ================= TABLE ================= */}
      <ProductsTable
        filteredProducts={filteredProducts}
        handleDelete={handleDelete}
      />
    </div>
  );
}
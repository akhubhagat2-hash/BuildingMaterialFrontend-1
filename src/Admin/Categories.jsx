import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categoryAPI } from "../api/axios";
import CategoriesTable from "./Tables/CategoriesTable";
import { useSearch } from "../Admin/SearchContext";

export default function Categories() {
  const navigate = useNavigate();

  const { search } = useSearch();

  const [categories, setCategories] = useState([]);

  // SEARCH FILTER
  const filteredCategories = categories.filter((category) => {
    const text = search.toLowerCase();

    return (
      category.name?.toLowerCase().includes(text) ||
      category.slug?.toLowerCase().includes(text) ||
      category.description?.toLowerCase().includes(text)
    );
  });

  // EDIT CATEGORY
  const handleEdit = (category) => {
    navigate(`/admin/categories/edit/${category._id}`);
  };

  // FETCH CATEGORIES
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await categoryAPI.get("/");

      console.log("API Response:", res.data);

      setCategories(
        Array.isArray(res.data)
          ? res.data
          : res.data.categories || []
      );
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE CATEGORY
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {
      await categoryAPI.delete(`/${id}`);

      setCategories((prev) =>
        prev.filter(
          (category) => (category._id || category.id) !== id
        )
      );

      alert("Category deleted successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to delete category");
    }
  };

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Categories Management
          </h1>

          <p className="text-gray-500 mt-1">
            Manage all product categories
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/categories/add")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl transition font-medium shadow"
        >
          + Add Category
        </button>

      </div>

      {/* TOTAL COUNT */}
      <div className="mb-4">
        <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-xl font-semibold">
          Total Categories: {filteredCategories.length}
        </span>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <div className="overflow-x-auto">

          <CategoriesTable
            categories={filteredCategories}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />

        </div>

      </div>

    </div>
  );
}
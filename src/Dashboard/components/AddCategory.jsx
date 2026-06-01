import React, { useState } from "react";
import { toast } from "react-toastify";
import { categoryAPI } from "../../api/axios";

export default function AddCategory() {

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    image: "",
    description: "",
    status: "Active",
    featured: false,
  });

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

 const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const response = await categoryAPI.post("/", formData);

    console.log(response.data);

    toast.success("Category Added Successfully");

    setFormData({
      name: "",
      slug: "",
      image: "",
      description: "",
      status: "Active",
      featured: false,
    });

  } catch (error) {

    console.log(error);

    toast.error(
      error.response?.data?.message || "Something went wrong"
    );
  }
};
  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-xl">

      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
        Add New Category
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Category Name */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Category Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Enter category name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
            required
          />
        </div>

        {/* Slug */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Category Slug
          </label>

          <input
            type="text"
            name="slug"
            placeholder="steel-pipes"
            value={formData.slug}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Image URL
          </label>

          <input
            type="text"
            name="image"
            placeholder="https://example.com/image.jpg"
            value={formData.image}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Description
          </label>

          <textarea
            name="description"
            rows="4"
            placeholder="Enter category description..."
            value={formData.description}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
          ></textarea>
        </div>

        {/* Status */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Status
          </label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {/* Featured */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="featured"
            checked={formData.featured}
            onChange={handleChange}
            className="w-5 h-5"
          />

          <label className="font-medium text-gray-700">
            Featured Category
          </label>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold text-lg"
        >
          Add Category
        </button>

      </form>
    </div>
  );
}
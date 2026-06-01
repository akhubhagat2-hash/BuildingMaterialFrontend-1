import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { rolesAPI } from "../api/axios";

export default function AddRole() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "Active",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await rolesAPI.post("/", formData);

      console.log("Role Added:", res.data);

      alert("Role added successfully");

      navigate("/admin/roles");
    } catch (error) {
      console.log(error);
      alert("Failed to add role");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-8">

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Add New Role
        </h1>

        <p className="text-gray-500 mb-8">
          Create a new user role and permissions
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* ROLE NAME */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Role Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter role name"
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Enter role description"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* STATUS */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>
            </select>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 pt-4">

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition"
            >
              {loading ? "Saving..." : "Save Role"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/roles")}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-xl font-medium transition"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}
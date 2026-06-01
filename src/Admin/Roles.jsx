import React, { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { rolesAPI } from "../api/axios";
import { useNavigate } from "react-router-dom";
import RolesTable from "./Tables/RolesTable";

export default function Roles() {
  const [roles, setRoles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const res = await rolesAPI.get("/");

      console.log("Roles API:", res.data);

      setRoles(
        Array.isArray(res.data?.data)
          ? res.data.data
          : Array.isArray(res.data)
          ? res.data
          : []
      );
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this role?"
    );

    if (!confirmDelete) return;

    try {
      await rolesAPI.delete(`/${id}`);

      setRoles((prev) =>
        prev.filter((role) => role._id !== id)
      );

      alert("Role deleted successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to delete role");
    }
  };

  const handleEdit = (role) => {
    console.log("Edit Role:", role);
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Roles Management
          </h1>

          <p className="text-gray-500 mt-1">
            Manage user roles and permissions
          </p>
        </div>

        <button 
        onClick={() => navigate("/admin/roles/add")}
         className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl transition font-medium shadow">
          + Add Role
        </button>
      </div>

      {/* TABLE */}
      <RolesTable/>
    </div>
  );
}
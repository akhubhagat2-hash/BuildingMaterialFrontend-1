import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { usersAPI } from "../api/axios";
import UsersTable from "./Tables/UsersTable";

import { useSearch } from "../Admin/SearchContext";

export default function Users() {
  const [users, setUsers] = useState([]);
  const { search } = useSearch();

  const filteredUsers = users.filter(
  (user) =>
    user.name
      ?.toLowerCase()
      .includes(search.toLowerCase()) ||
    user.email
      ?.toLowerCase()
      .includes(search.toLowerCase())
);

  const navigate = useNavigate();

  const handleEdit = (user) => {
    navigate(`/admin/users/edit/${user._id}`);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await usersAPI.get("/");

      console.log("Users API:", res.data);

      setUsers(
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
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await usersAPI.delete(`/${id}`);

      setUsers((prev) =>
        prev.filter(
          (user) => (user._id || user.id) !== id
        )
      );

      alert("User deleted successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to delete user");
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
     <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Users Management
          </h1>

           <p className="text-gray-500 mt-1">
            Manage all registered users
          </p>
        </div>

        <div className="bg-blue-100 text-blue-600 px-4 py-2 rounded-xl font-semibold">
          Total Users: {filteredUsers.length}
        </div>
      </div>

      {/* Table */}
      <UsersTable
        users={filteredUsers}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
}
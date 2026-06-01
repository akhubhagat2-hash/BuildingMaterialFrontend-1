import React from "react";
import { Pencil, Trash2 } from "lucide-react";

export default function RolesTable({
  roles = [],
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left">ID</th>
              <th className="p-4 text-left">Role Name</th>
              <th className="p-4 text-left">Description</th>
              <th className="p-4 text-left">Users</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {roles.length > 0 ? (
              roles.map((role, index) => (
                <tr
                  key={role._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium">
                    #{index + 1}
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                        {role.name?.charAt(0)?.toUpperCase()}
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        {role.name}
                      </h3>
                    </div>
                  </td>

                  <td className="p-4 text-gray-600">
                    {role.description}
                  </td>

                  <td className="p-4">
                    {role.users || 0}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        role.status === "Inactive"
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {role.status || "Active"}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => handleEdit(role)}
                        className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(role._id)}
                        className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-10 text-gray-500"
                >
                  No Roles Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
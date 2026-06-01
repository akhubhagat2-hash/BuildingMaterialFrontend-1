import React from "react";

const UsersTable = ({ users = [], handleEdit, handleDelete}) => {

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Header */}
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left font-semibold text-gray-700">
                ID
              </th>

              <th className="p-4 text-left font-semibold text-gray-700">
                User
              </th>

              <th className="p-4 text-left font-semibold text-gray-700">
                Email
              </th>

              <th className="p-4 text-left font-semibold text-gray-700">
                Role
              </th>

              <th className="p-4 text-left font-semibold text-gray-700">
                Status
              </th>

              <th className="p-4 text-center font-semibold text-gray-700">
                Actions
              </th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => (
                <tr
                  key={user._id || user.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  {/* ID */}
                  <td className="p-4 font-medium text-gray-700">
                    #{index + 1}
                  </td>

                  {/* User Info */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-lg">
                        {user.name?.charAt(0)?.toUpperCase()}
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {user.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          {user.phone || "No Phone"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="p-4 text-gray-700">
                    {user.email}
                  </td>

                  {/* Role */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        user.role === "admin"
                          ? "bg-purple-100 text-purple-600"
                          : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      {user.role || "user"}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        user.status === "Inactive"
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {user.status || "Active"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => handleEdit(user)}
                        className="px-4 py-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(user._id || user.id)
                        }
                        className="px-4 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-10 text-gray-500"
                >
                  No Users Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersTable;
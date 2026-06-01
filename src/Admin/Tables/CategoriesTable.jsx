import React from "react";

const CategoriesTable = ({ categories = [], handleEdit, handleDelete,}) => {
    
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
                Category
              </th>

              <th className="p-4 text-left font-semibold text-gray-700">
                Slug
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
            {categories.length > 0 ? (
              categories.map((category, index) => (
                <tr
                  key={category._id || category.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  {/* ID */}
                  <td className="p-4 font-medium text-gray-700">
                    #{index + 1}
                  </td>

                  {/* Category */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                        {category.name?.charAt(0)?.toUpperCase()}
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {category.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          {category.description || "No Description"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Slug */}
                  <td className="p-4 text-gray-700">
                    {category.slug || "N/A"}
                  </td>

                  {/* Status */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        category.status === "Inactive"
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {category.status || "Active"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => handleEdit(category)}
                        className="px-4 py-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(category._id || category.id)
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
                  colSpan="5"
                  className="text-center py-10 text-gray-500"
                >
                  No Categories Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CategoriesTable;
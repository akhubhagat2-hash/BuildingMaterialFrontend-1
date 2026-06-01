import React from "react";

const ProductTable = ({ products = [], handleEdit, handleDelete,}) => {
    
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
                Product
              </th>

              <th className="p-4 text-left font-semibold text-gray-700">
                Category
              </th>

              <th className="p-4 text-left font-semibold text-gray-700">
                Price
              </th>

              <th className="p-4 text-left font-semibold text-gray-700">
                Stock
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
            {products.length > 0 ? (
              products.map((product, index) => (
                <tr
                  key={product._id || product.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  {/* ID */}
                  <td className="p-4 font-medium text-gray-700">
                    #{index + 1}
                  </td>

                  {/* Product */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={
                          product.image ||
                          "https://via.placeholder.com/60"
                        }
                        alt={product.name}
                        className="w-12 h-12 rounded-xl object-cover border"
                      />

                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {product.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          {product.brand || "No Brand"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="p-4 text-gray-700">
                    {product.category || "N/A"}
                  </td>

                  {/* Price */}
                  <td className="p-4 font-semibold text-gray-800">
                    ₹{product.price}
                  </td>

                  {/* Stock */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        product.stock > 0
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {product.stock > 0
                        ? `${product.stock} In Stock`
                        : "Out of Stock"}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        product.status === "Inactive"
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {product.status || "Active"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => handleEdit(product)}
                        className="px-4 py-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(product._id || product.id)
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
                  colSpan="7"
                  className="text-center py-10 text-gray-500"
                >
                  No Products Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;
// src/Vendor/components/ProductTable.jsx

import React from "react";

import { Edit, Trash2 } from "lucide-react";

export default function ProductsTable({
  filteredProducts,
  handleDelete,
}) {
  return (

    /* ================= TABLE ================= */
    <div className="bg-white rounded-2xl shadow overflow-hidden">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50 border-b">

            <tr className="text-left text-gray-600">

              <th className="p-4">Image</th>

              <th className="p-4">Product</th>

              <th className="p-4">Category</th>

              <th className="p-4">Price</th>

              <th className="p-4">Stock</th>

              <th className="p-4">Status</th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>
          </thead>

          <tbody>

            {filteredProducts.length > 0 ? (

              filteredProducts.map((product) => (

                <tr
                  key={product.id}
                  className="border-b hover:bg-gray-50 transition"
                >

                  {/* Image */}
                  <td className="p-4">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 rounded-xl object-cover border"
                    />

                  </td>

                  {/* Product */}
                  <td className="p-4">

                    <h3 className="font-semibold text-gray-800">
                      {product.name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      ID: #{product.id}
                    </p>

                  </td>

                  {/* Category */}
                  <td className="p-4 text-gray-700">

                    {product.category}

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
                        product.status === "Active"
                          ? "bg-blue-100 text-blue-600"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {product.status}
                    </span>

                  </td>

                  {/* Actions */}
                  <td className="p-4">

                    <div className="flex items-center justify-center gap-3">

                      {/* Edit */}
                      <button className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition">

                        <Edit size={18} />

                      </button>

                      {/* Delete */}
                      <button
                        onClick={() =>
                          handleDelete(product.id)
                        }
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
}
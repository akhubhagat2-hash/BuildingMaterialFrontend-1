// src/Vendor/components/tables/CustomersTable.jsx

import React from "react";

import { User, Mail, Phone, Eye, Trash2,} from "lucide-react";

export default function CustomersTable({
  filteredCustomers,
  handleDelete,
}) {

  return (

    <div className="bg-white rounded-2xl shadow overflow-hidden">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50 border-b">

            <tr className="text-left text-gray-600">

              <th className="p-4">
                Customer
              </th>

              <th className="p-4">
                Email
              </th>

              <th className="p-4">
                Phone
              </th>

              <th className="p-4">
                Role
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>
          </thead>

          <tbody>

            {filteredCustomers.length > 0 ? (

              filteredCustomers.map((customer) => (

                <tr
                  key={customer.id}
                  className="border-b hover:bg-gray-50 transition"
                >

                  {/* Customer */}
                  <td className="p-4">

                    <div className="flex items-center gap-3">

                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">

                        <User size={22} />

                      </div>

                      <div>

                        <h3 className="font-semibold text-gray-800">
                          {customer.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          ID: #{customer.id}
                        </p>

                      </div>

                    </div>

                  </td>

                  {/* Email */}
                  <td className="p-4">

                    <div className="flex items-center gap-2 text-gray-700">

                      <Mail size={18} />

                      {customer.email}

                    </div>

                  </td>

                  {/* Phone */}
                  <td className="p-4">

                    <div className="flex items-center gap-2 text-gray-700">

                      <Phone size={18} />

                      {customer.phone || "N/A"}

                    </div>

                  </td>

                  {/* Role */}
                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        customer.role === "vendor"
                          ? "bg-purple-100 text-purple-600"
                          : customer.role === "admin"
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {customer.role || "user"}
                    </span>

                  </td>

                  {/* Actions */}
                  <td className="p-4">

                    <div className="flex justify-center gap-3">

                      {/* View */}
                      <button className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition">

                        <Eye size={18} />

                      </button>

                      {/* Delete */}
                      <button
                        onClick={() =>
                          handleDelete(customer.id)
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
                  colSpan="5"
                  className="text-center py-10 text-gray-500"
                >
                  No Customers Found
                </td>

              </tr>
            )}

          </tbody>
        </table>
      </div>
    </div>
  );
}
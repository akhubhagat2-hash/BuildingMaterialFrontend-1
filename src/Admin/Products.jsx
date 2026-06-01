import React, { useEffect, useState } from "react";
import ProductTable from "./Tables/ProductTable";
import { useNavigate } from "react-router-dom";
import { useSearch } from "../Admin/SearchContext";

export default function Products() {
  const [products, setProducts] = useState([]);

  const { search } = useSearch();

  const navigate = useNavigate();

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.log(error));
  }, []);

  const handleEdit = (product) => {
    navigate(`/admin/products/edit/${product._id || product.id}`);
  };

  const handleDelete = (id) => {
    setProducts((prev) =>
      prev.filter(
        (product) => (product._id || product.id) !== id
      )
    );
  };

   const filteredProducts = products.filter(
    (product) =>
      product.name?.toLowerCase().includes(search.toLowerCase()) ||
      product.brand?.toLowerCase().includes(search.toLowerCase()) ||
      product.category?.toLowerCase().includes(search.toLowerCase())
  );
  

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Products Management
        </h1>

        <button
          onClick={() => navigate("/admin/products/add")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl transition font-medium shadow"
        >
         + Add Product
        </button>
      </div>

      <ProductTable
        products={filteredProducts}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
}
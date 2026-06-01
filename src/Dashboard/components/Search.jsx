import { useState } from "react";

export default function Search({ data }) {
  const [query, setQuery] = useState("");


  const filteredProducts = data.filter((item) => {
    return (
      item.Brand?.toLowerCase().includes(query.toLowerCase()) ||
      item.products?.toLowerCase().includes(query.toLowerCase()) ||
      item.category?.[0]?.type?.toLowerCase().includes(query.toLowerCase())
    );
  });

  return (
    <div className="p-5">
      
      <input
        type="text"
        placeholder="Search products..."
        className="border px-3 py-2 w-full mb-4"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      
      {query && filteredProducts.length > 0 ? (
        <div className="grid grid-cols-4 gap-4">
          {filteredProducts.map((item, index) => (
            <div key={index} className="border p-3 rounded shadow">
              <h3 className="font-semibold">{item.Brand}</h3>
              <p className="text-sm text-gray-600">
                {item.products}
              </p>
              <p className="text-xs text-gray-500">
                {item.category?.[0]?.type}
              </p>
            </div>
          ))}
        </div>
      ) : query ? (
        <p>No products found</p>
      ) : (
        <p className="text-gray-500">Start typing to search...</p>
      )}
    </div>
  );
}
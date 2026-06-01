import React from "react";
import { ChevronDown } from "lucide-react";

export default function ProductFilterBar({
  productTypes,
  brands,
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  sort,
  setSort,
  totalProducts,
}) {

  return (
    <div className="w-full bg-white border-b border-gray-200 px-6 md:px-10 py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

      {/* LEFT */}
      <div className="flex flex-wrap items-center gap-6">

        <span className="text-lg font-semibold">
          Filter:
        </span>

        {/* CATEGORY */}
        <div className="relative">

          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value)
            }
            className="appearance-none bg-transparent pr-8 outline-none cursor-pointer text-lg"
          >
            <option value="">
              All Categories
            </option>

            {productTypes.map((item, index) => (
              <option key={index} value={item}>
                {item}
              </option>
            ))}
          </select>

          <ChevronDown
            size={18}
            className="absolute right-0 top-1/2 -translate-y-1/2"
          />
        </div>

        {/* BRAND */}
        <div className="relative">

          <select
            value={selectedBrand}
            onChange={(e) =>
              setSelectedBrand(e.target.value)
            }
            className="appearance-none bg-transparent pr-8 outline-none cursor-pointer text-lg"
          >
            <option value="">
              All Brands
            </option>

            {brands.map((brand, index) => (
              <option key={index} value={brand}>
                {brand}
              </option>
            ))}
          </select>

          <ChevronDown
            size={18}
            className="absolute right-0 top-1/2 -translate-y-1/2"
          />
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-6">

        {/* SORT */}
        <div className="flex items-center gap-3">

          <span className="text-lg font-semibold">
            Sort by:
          </span>

          <div className="relative">

            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value)
              }
              className="appearance-none bg-transparent pr-8 outline-none cursor-pointer text-lg"
            >
              <option value="Featured">
                Featured
              </option>

              <option value="A-Z">
                A-Z
              </option>

              <option value="Z-A">
                Z-A
              </option>
            </select>

            <ChevronDown
              size={18}
              className="absolute right-0 top-1/2 -translate-y-1/2"
            />
          </div>
        </div>

        {/* TOTAL */}
        <p className="text-gray-500 text-lg">
          {totalProducts} products
        </p>
      </div>
    </div>
  );
}
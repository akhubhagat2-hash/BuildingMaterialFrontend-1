import React, { useState, useEffect } from "react";
import "./Steeltable.css";
import { useCart } from "../CartContext";
import {useWishlist} from "./components/WishlistContext";
import CartIcon from "./components/Icons/CartIcons";
import RatingIcons from "./components/Icons/RatingIcons";
import Pagination from "./components/Pagination";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import ProductDetail from "./components/ProductDetail";

export default function Steeltable({ searchQuery = "" }) {
  const [data, setData] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productDetail, setProductDetail] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const [quantity, setQuantity] = useState(1);
  const { cart, addToCart } = useCart();
  const [loadedImages, setLoadedImages] = useState({});
  const { wishlist, toggleWishlist, isWishlisted,} = useWishlist();  
  const user = JSON.parse(localStorage.getItem("user"));

  
  const isSearchMode = Boolean(searchQuery);

  
  useEffect(() => {
    if (searchQuery) {
      setSelectedProduct("Search Results");
      setCurrentPage(1);
    }
  }, [searchQuery]);

  useEffect(() => {
    Promise.all([
      fetch("/data/steel.json").then((res) => res.json()),
      fetch("/data/sand.json").then((res) => res.json()),
      fetch("/data/cement.json").then((res) => res.json()),
      fetch("/data/concrete.json").then((res) => res.json()),
      fetch("/data/timber.json").then((res) => res.json()),
      fetch("/data/doors.json").then((res) => res.json()),
      fetch("/data/windows.json").then((res) => res.json()),
      fetch("/data/ceilingmaterial.json").then((res) => res.json()),
      fetch("/data/plumbingmaterial.json").then((res) => res.json()),
      fetch("/data/electricalcomponents.json").then((res) => res.json()),
      fetch("/data/tiles&flooring.json").then((res) => res.json()),
      fetch("/data/painting&coating.json").then((res) => res.json()),
      fetch("/data/drywall.json").then((res) => res.json()),
      fetch("/data/firedoors.json").then((res) => res.json()),
      fetch("/data/garagedoors.json").then((res) => res.json()),
      fetch("/data/adhesives.json").then((res) => res.json()),
      fetch("/data/glass.json").then((res) => res.json()),
      fetch("/data/hvac.json").then((res) => res.json()),
      fetch("/data/masonry.json").then((res) => res.json()),
      fetch("/data/reinforcedsteel.json").then((res) => res.json()),
    ])
      .then((allData) => {
        const merged = allData.reduce((acc, file) => {
          if (Array.isArray(file)) return [...acc, ...file];
          if (file && typeof file === "object") {
            return [...acc, ...Object.values(file).flat()];
          }
          return acc;
        }, []);
        setData(merged);
      })
      .catch(console.error);
  }, []);

  if (data.length === 0) return <p>Loading...</p>;

  const productTypes = [
    ...new Set(data.map((item) => item.products).filter(Boolean)),
  ];

  
  const filteredData = data.filter((item) => {
  if (isSearchMode) {
    const text = searchQuery.toLowerCase();

    return (
      item.Brand?.toLowerCase().includes(text) ||
      item.products?.toLowerCase().includes(text)
    );
  }

  return item.products === selectedProduct;
});

const uniqueData = Array.from(
  new Map(
    filteredData.map((item, index) => [
      item.id ||
      item._id ||
      item.slug ||
      `${item.Brand}-${item.products}-${item.image}-${index}`,
      item,
    ])
  ).values()
);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
 const paginatedData = uniqueData.slice(
  startIndex,
  startIndex + itemsPerPage
);

  const productImages = {
    Steel: "/assets/images/background/steel.jpg.jpeg",
    Cement: "/assets/images/background/cement.jpeg",
    Glass: "/assets/images/background/glass.jpg",
    Timber: "/assets/images/background/Timber.jpeg",
    Sand: "/assets/images/background/sand.jpeg",
    Concrete: "/assets/images/background/concrete.jpeg",
    Doors: "/assets/images/background/doors.jpeg",
    "Dry Wall": "/assets/images/background/drywall.jpeg",
    Windows: "/assets/images/background/window.jpeg",
    Adhesives: "/assets/images/background/adhesives.jpeg",
    "Electrical Components": "/assets/images/background/electrical.jpg",
    "Fire Doors": "/assets/images/background/firedoor.jpeg",
    "Garage Doors": "/assets/images/background/garagedoor.jpeg",
    Masonry: "/assets/images/background/masonry.jpeg",
    "Reinforced Steel": "/assets/images/background/reinforced.jpeg",
    "Tiles & Flooring": "/assets/images/background/tiles.jpeg",
    "Painting & Coating": "/assets/images/background/painting.jpeg",
    "Plumbing Materials": "/assets/images/background/plumbing.jpeg",
    "Ceiling Materials": "/assets/images/background/ceiling.jpeg",
  };

    const descriptions = {
    Sand: "High-quality sand materials for construction and infrastructure.",
    Cement: "Durable cement products for all building requirements.",
    Steel: "Premium steel materials for strong structural support.",
    Glass: "Reliable glass materials crafted for strength, clarity, and modern design.",
    Timber: "Engineered timber solutions designed for long-lasting structural performance.",
    Concrete: "Advanced concrete materials built for strength, stability, and modern architecture.",
    Doors: "Premium interior and exterior doors for contemporary construction projects.",
    "Dry wall": "Modern drywall solutions offering fast installation and superior interior performance.",
    Windows: "Durable and elegant windows for residential and commercial construction projects.",
    Adhesives: "Advanced bonding solutions for modern construction and finishing requirements.",
    "Electrical Components": "Professional electrical components designed for modern infrastructure and smart systems.",
    "Fire Doors": "High-quality fire doors designed to enhance safety and structural protection.",
    "Garage Doors": "Premium garage door solutions designed for security, durability, and modern functionality.",
    Masonry: "High-quality masonry solutions for residential, commercial, and infrastructure projects.",
    "Reinforced Steel": "Engineered reinforced steel systems delivering strength, flexibility, and structural integrity.",
    "Tiles & Flooring": "Stylish and reliable tiles and flooring solutions for modern construction projects.",
    "Painting & Coating": "Advanced coating solutions engineered for superior finish, strength, and weather resistance.",
    "Plumbing Materials": "Premium plumbing materials designed for reliable, efficient, and long-lasting water systems.",
    "Ceiling Materials": "Modern ceiling materials engineered for style, insulation, and structural performance.",

  };

  if (productDetail) {
  return (
    <ProductDetail
      productDetail={productDetail}
      setProductDetail={setProductDetail}
    />
  );
}
 

  return (
    <div className="mt-11 rounded-2xl border border-gray-200 dark:border-black/15 overflow-hidden bg-white dark:bg-dark p-6">
      <motion.div className="mb-8"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
        <h1 className="text-4xl font-bold bg-linear-to-r from-blue-700 via-indigo-500 to-purple-500 text-transparent bg-clip-text">
          Material Products
        </h1>

      <p className="mt-4 inline-flex items-center rounded-full bg-white border border-gray-200 px-8 py-3 text-md font-medium text-gray-700 shadow-md backdrop-blur-md">
      <span className="mr-2 text-blue-600">●</span>
      Explore high-quality construction materials for your projects
      </p>
      </motion.div>

      
      {!selectedProduct && !isSearchMode && (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

    {productTypes.map((product, index) => (
      <motion.div key={index} onClick={() => { setSelectedProduct(product);
      setCurrentPage(1);
    }}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition duration-300 border border-gray-200 dark:border-black/15"
    >

        {/* Image */}
        <div className="h-44 overflow-hidden">
          <img
            className={`w-full h-full object-cover transition duration-500 hover:scale-105
              ${loadedImages[index] ? "opacity-100" : "opacity-0"}`}
            src={productImages[product] || productImages.Default}
            alt={product}
            loading="lazy"
            onLoad={() =>
              setLoadedImages((prev) => ({ ...prev, [index]: true }))
            }
          />
        </div>

        {/* Content */}
      <div className="p-4 flex flex-col h-[170px]">

        {/* Title */}
        <h3 className="text-sm sm:text-base font-semibold text-gray-800 mb-1 line-clamp-1">
        {product}
        </h3>

        {/* Description */}
        <p className="text-gray-500 text-sm line-clamp-3 flex-1">
        {descriptions[product] ||
        "Explore premium construction materials for your projects."}
        </p>

        {/* Button */}
        <button className="mt-4 flex items-center gap-1 text-blue-600 text-sm font-medium hover:gap-2 transition-all duration-300">
        Know More →
        </button>

      </div>

      </motion.div>
    ))}

  </div>
)}

      
      {(selectedProduct || isSearchMode) && (
        <div>
          <div className=" text-left">
            <button
              onClick={() => {
                if (isSearchMode) {
                  window.history.pushState({}, "", "/");
                  window.location.reload();
                } else {
                  setSelectedProduct(null);
                }
              }}
              className="flex items-center gap-2 mb-6 px-4 py-2 bg-white shadow-md rounded-full hover:bg-blue-600 hover:text-white transition group"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 group-hover:-translate-x-1 transition"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>

              <span className="font-medium">Back to Categories</span>
            </button>
          </div>

          <h2 className=" title mb-5 bg-blue-700 text-3xl font-bold text-gray-800">
            {searchQuery
              ? `Search Results for "${searchQuery}"`
              : selectedProduct}
          </h2>

       <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
       initial="hidden"
       whileInView="visible"
       viewport={{ once: true }}
       variants={{
       visible: {
       transition: {
      },
    },
  }}
>
          {paginatedData.map((item, index) => (

          <motion.div key={index}
          className="steel-card cursor-pointer"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: index * 0.0 }}
          viewport={{ once: true }}
          whileHover={{ y: -8 }} 

          onClick={() => setProductDetail(item)}
>
          <span className="badge">Top Brand</span>

          <div className="relative">

        <img src={item.image} 
        alt={item.Brand}
        // loading="lazy"
        decoding="async"
        onLoad={() =>
        setLoadedImages((prev) => ({...prev, [item.image]: true, 
    }))
  }
  className={`w-full h-48 object-cover rounded transition duration-100
    ${loadedImages[item.image] ? "opacity-100" : "opacity-0"}`}
/>
                  
                  {/* Wishlist Button */}
               <button
               onClick={(e) => {

               e.stopPropagation();

               toggleWishlist(item);

            }}

              className={`absolute top-4 right-4 p-2 rounded-full
              hover:scale-110 hover:shadow-lg active:scale-95
              transition-all duration-300 ease-in-out

            ${
            !user
          ? "bg-gray-400 cursor-not-allowed"
            : isWishlisted(item)
            ? "bg-red-600 text-white cursor-pointer"
            : "bg-blue-600 text-white cursor-pointer"
          }`}
         >
           <svg
           xmlns="http://www.w3.org/2000/svg"
           fill={
           isWishlisted(item)
           ? "currentColor"
           : "none"
          }
          viewBox="0 0 24 24"
     strokeWidth="1.5"
    stroke="currentColor"
    className="size-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
    />
  </svg>
</button>
                </div>

                <div className="p-6 relative">
                  {/* Cart Button */}
                  <button onClick={(e) => {
                  e.stopPropagation();
                  addToCart(item);
                }}
                
                    className="rounded-full z-10 absolute right-4 -top-6 cursor-pointer text-white flex justify-center items-center p-2 bg-blue-700 hover:bg-blue-800 hover:scale-110 hover:shadow-lg active:scale-95 transition-all duration-300 ease-in-out"
                    aria-label="Add to cart"
                  >
                    <CartIcon />
                  </button>
                </div>

                <div className="card-content text-lg mb-1 text-left m-1.5 ">
                  <h3>{item.Brand}</h3>

                  <div>
                    <span className="price">₹1</span>
                    <span className="old-price">₹799</span>
                  </div>
                </div>

                <div className="flex gap-1 justify-end ">
                  <RatingIcons />
                  <RatingIcons />
                  <RatingIcons />
                  <RatingIcons />
                  <RatingIcons />
                </div>

                <button
                  className="steel-card-button"
                  onClick={(e) => {
                  e.stopPropagation();
                  addToCart(item);
                }}
                >
                  Add to Cart
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      )}

      
      <Pagination
        currentPage={currentPage}
        totalPages={Math.max(1, totalPages)}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}
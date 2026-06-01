import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./CartContext";
import { Toaster } from "react-hot-toast";
import { WishlistProvider } from "./Dashboard/components/WishlistContext";
import { SearchProvider } from "./Admin/SearchContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
   <SearchProvider>
    <CartProvider>
      <WishlistProvider>
      <Toaster position="top-right" />
        <App />
      </WishlistProvider>
    </CartProvider>
   </SearchProvider>
  </BrowserRouter>
);
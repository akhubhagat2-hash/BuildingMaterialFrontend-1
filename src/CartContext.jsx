import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  
  const addToCart = (item) => {

  setCart((prev) => {

    const existing = prev.find(
      (p) => p.id === item.id
    );

    // If product already exists
    if (existing) {

      return prev.map((p) =>

        p.id === item.id

          ? {
              ...p,

              qty:
                p.qty + (item.quantity || 1),
            }

          : p
      );
    }

    // New product
    return [
      ...prev,

      {
        ...item,

        qty: item.quantity || 1,
      },
    ];
  });
};

    const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  
  const updateQty = (id, action) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty =
              action === "inc"
                ? item.qty + 1
                : Math.max(1, item.qty - 1);

            return { ...item, qty: newQty };
          }
          return item;
        })
    );
  };

  
  const clearCart = () => setCart([]);

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.qty * (item.price || 1),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
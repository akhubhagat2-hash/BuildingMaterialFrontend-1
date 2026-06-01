import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { toast } from "react-toastify";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {

  const [wishlist, setWishlist] = useState([]);

  const [user, setUser] = useState(null);

  // ================= GET USER ID =================
  const userId =
    user?._id || user?.id;

  // ================= GET UNIQUE PRODUCT ID =================
  const getId = (item) =>
    item?._id ||
    item?.id ||
    item?.productId ||
    item?.slug;

  // ================= LOAD USER =================
  useEffect(() => {

    const storedUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    setUser(storedUser);

    const syncUser = () => {

      const updatedUser = JSON.parse(
        localStorage.getItem("currentUser")
      );

      setUser(updatedUser);
    };

    window.addEventListener("storage", syncUser);

    return () => {

      window.removeEventListener(
        "storage",
        syncUser
      );
    };

  }, []);

  // ================= LOAD USER WISHLIST =================
  useEffect(() => {

    if (userId) {

      const savedWishlist =
        JSON.parse(
          localStorage.getItem(
            `wishlist_${userId}`
          )
        ) || [];

      setWishlist(savedWishlist);

    } else {

      setWishlist([]);
    }

  }, [userId]);

  // ================= SAVE WISHLIST =================
  useEffect(() => {

    if (userId) {

      localStorage.setItem(
        `wishlist_${userId}`,
        JSON.stringify(wishlist)
      );
    }

  }, [wishlist, userId]);

  // ================= TOGGLE WISHLIST =================
  const toggleWishlist = (item) => {

    if (!userId) {

      toast.error("Please login first 🔒");

      return;
    }

    const exists = wishlist.some(
      (product) =>
        getId(product) === getId(item)
    );

    if (exists) {

      setWishlist((prev) =>
        prev.filter(
          (product) =>
            getId(product) !== getId(item)
        )
      );

      toast.info("Removed from Wishlist");

    } else {

      setWishlist((prev) => [
        ...prev,
        item,
      ]);

      toast.success(
        "Added to Wishlist ❤️"
      );
    }
  };

  // ================= CHECK WISHLIST =================
  const isWishlisted = (item) => {

    return wishlist.some(
      (product) =>
        getId(product) === getId(item)
    );
  };

  // ================= REMOVE ITEM =================
  const removeFromWishlist = (item) => {

    setWishlist((prev) =>
      prev.filter(
        (product) =>
          getId(product) !== getId(item)
      )
    );

    toast.info("Removed from Wishlist");
  };

  return (

    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isWishlisted,
        removeFromWishlist,
        user,
      }}
    >

      {children}

    </WishlistContext.Provider>
  );
};

export const useWishlist = () =>
  useContext(WishlistContext);
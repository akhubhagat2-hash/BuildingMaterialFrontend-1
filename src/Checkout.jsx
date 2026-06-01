import React, { useEffect, useState } from "react";
import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion"

export default function Checkout() {
  const { cart, totalPrice } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    pincode: "",
    city: "",
  });

  const [payment, setPayment] = useState("upi");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("address"));
    if (saved) setForm(saved);
  }, []);

  const handlePincode = async (value) => {
    setForm({ ...form, pincode: value });

    if (value.length === 6) {
      try {
        const res = await fetch(
          `https://api.postalpincode.in/pincode/${value}`
        );
        const data = await res.json();

        if (data[0].Status === "Success") {
          setForm((prev) => ({
            ...prev,
            city: data[0].PostOffice[0].District,
          }));
        } else {
          toast.error("Invalid Pincode");
        }
      } catch {
        toast.error("Error fetching location");
      }
    }
  };

  const handlePayment = async () => {
  console.log("Payment Clicked");

  if (!form.name || !form.phone || !form.address) {
    toast.error("Please fill all required fields");
    return;
  }

  if (!window.Razorpay) {
    toast.error("Razorpay SDK not loaded");
    return;
  }

  const options = {
    key: "rzp_live_Ruh4HUFhnZWbHY",
    amount: Number(totalPrice) * 100,
    currency: "INR",
    name: "Acme Corp",
    description: "Order Payment",

    handler: function (response) {
      console.log(response);
      toast.success("Payment Successful ✅");
    },

    prefill: {
      name: form.name,
      contact: form.phone,
      email: "test@gmail.com",
    },

    theme: {
      color: "#6366f1",
    },
  };

  try {
    const rzp = new window.Razorpay(options);

    rzp.on("payment.failed", function (response) {
      console.error(response.error);
      toast.error(response.error.description);
    });

    rzp.open();
  } catch (err) {
    console.error(err);
    toast.error("Payment failed to initialize");
  }

  const saveOrderToLocal = (cartItems, totalAmount) => {
  const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];

  const newOrder = {
    id: "ORD" + Date.now(),
    date: new Date().toISOString(),
    items: cartItems,
    total: totalAmount,
    status: "Pending",
  };

  const updatedOrders = [newOrder, ...existingOrders];

  localStorage.setItem("orders", JSON.stringify(updatedOrders));
 };
};

  if (cart.length === 0) {
    return (
      <div className="h-[60vh] flex items-center justify-center text-gray-500 text-lg">
        🛒 Your cart is empty
      </div>
    );
  }

  return (
  <motion.div className="min-h-screen bg-linear-to-br from-gray-100 via-white to-gray-200 px-4 py-10 flex justify-center"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
  >
    
    <div className="w-full max-w-6xl grid lg:grid-cols-3 gap-8">

      {/* LEFT - FORM */}
      <div className="lg:col-span-2 space-y-6">

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border">
          <h2 className="text-2xl font-bold text-gray-800">
            Checkout Details
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Enter your details to complete the order
          </p>
        </div>

        {/* Payment Methods */}
        {/* <div className="bg-white rounded-2xl shadow-sm p-6 border">
          <h3 className="font-semibold mb-4 text-gray-700">Payment Method</h3>

          <div className="grid grid-cols-3 gap-3">
            {["UPI", "CARD", "COD"].map((p) => (
              <button
                key={p}
                onClick={() => setPayment(p)}
                className={`py-3 rounded-xl border text-sm font-medium transition-all
                  ${
                    payment === p
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                      : "bg-gray-50 hover:bg-gray-100 text-gray-700"
                  }`}
              >
                {p.toUpperCase()}
              </button>
            ))}
          </div>
        </div> */}

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border space-y-4">

         
  <input
    placeholder="Full Name"
    value={form.name}
    onChange={(e) => setForm({ ...form, name: e.target.value })}
    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
  />

  
  <input
    placeholder="Phone Number"
    value={form.phone}
    onChange={(e) => setForm({ ...form, phone: e.target.value })}
    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
  />

  
  <input
    type="email"
    placeholder="Email Address"
    value={form.email}
    onChange={(e) => setForm({ ...form, email: e.target.value })}
    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
  />

  

  
  <input
    placeholder="Street Address / House No."
    value={form.address}
    onChange={(e) => setForm({ ...form, address: e.target.value })}
    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
  />

  
  <input
    placeholder="Landmark (Optional)"
    value={form.landmark}
    onChange={(e) => setForm({ ...form, landmark: e.target.value })}
    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
  />

  
  <div className="grid grid-cols-2 gap-4">

    <input
      placeholder="Pincode"
      value={form.pincode}
      onChange={(e) => handlePincode(e.target.value)}
      className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
    />

    <input
      placeholder="City"
      value={form.city}
      readOnly
      className="w-full px-4 py-3 border rounded-xl bg-gray-100 text-gray-600"
    />

  </div>

  
  <input
    placeholder="State"
    value={form.state}
    onChange={(e) => setForm({ ...form, state: e.target.value })}
    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
  />

  
  <input
    placeholder="Country"
    value={form.country}
    onChange={(e) => setForm({ ...form, country: e.target.value })}
    className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
  />

</div>
      </div>

      
      <div className="lg:sticky lg:top-10 h-fit">

        <div className="bg-white rounded-2xl shadow-md border p-6">

          <h3 className="text-lg font-semibold mb-5">
            Order Summary
          </h3>

          <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-3 items-center">

                <img
                  src={item.image}
                  className="w-12 h-12 rounded-lg object-cover border"
                />

                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">
                    {item.Brand}
                  </p>
                  <p className="text-xs text-gray-500">
                    ₹{item.price || 1} × {item.qty}
                  </p>
                </div>

                <span className="font-semibold text-gray-800">
                  ₹{(item.price || 1) * item.qty}
                </span>

              </div>
            ))}
          </div>

          <div className="border-t my-5" />

          <div className="space-y-2 text-sm">

            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Shipping</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>

            <div className="flex justify-between text-lg font-bold pt-2">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>

          </div>

          {/* PAY BUTTON */}
          <button
            onClick={handlePayment}
            disabled={!form.phone || !form.name || !form.address}
            className={`w-full mt-6 py-3 rounded-xl font-semibold transition-all
              ${
                form.phone && form.name && form.address
                  ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white hover:scale-[1.02]"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
          >
            Pay ₹{totalPrice}
          </button>

          <p className="text-xs text-center text-gray-500 mt-4">
            🔒 Secure encrypted payment
          </p>

        </div>
      </div>

    </div>
  </motion.div>
);
}
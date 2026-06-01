import React, { useState } from "react";
import { authAPI } from "../../api/axios";
import { toast } from "react-toastify";

export default function ForgotPassword() {

    const [showForgotPassword, setShowForgotPassword] = useState(false);
    const [forgotEmail, setForgotEmail] = useState("");

  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await authAPI.post("/forgot-password", {
        email,
      });

      toast.success(res.data.message);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed to send reset link"
      );
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      <h2 className="text-2xl font-bold mb-4">
        Forgot Password
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <button
          type="submit"
          className="w-full mt-4 bg-blue-600 text-white p-3 rounded-lg"
        >
          Send Reset Link
        </button>
      </form>
    </div>
  );
}
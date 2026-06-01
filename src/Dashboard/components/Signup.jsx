import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { authAPI } from "../../api/axios";

export default function AuthPage({ show, onClose }) {

  const [isLogin, setIsLogin] = useState(true);

  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !form.email ||
      !form.password ||
      (!isLogin && !form.full_name)
    ) {
      toast("Please fill all fields");
      return;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      toast("Enter valid email");
      return;
    }

    // Password Validation
    if (form.password.length < 6) {
      toast("Password must be at least 6 characters");
      return;
    }

    try {

      // LOGIN
      if (isLogin) {

        const res = await authAPI.post("/login", {
          email: form.email,
          password: form.password,
        });

        console.log(res.data);

        const user = res.data.user;

        console.log(user.role);

        localStorage.setItem("currentUser", JSON.stringify(user));

        toast("Login Successful");

        // NAVIGATE FIRST
       if (user.role === "admin") {
       navigate("/admin");
      } 
       else if (user.role === "vendor") {
       navigate("/vendor");
      } 
       else {
       navigate("/usersdashboard");
      }

        // CLOSE MODAL AFTER NAVIGATION
        onClose();
      }

      // SIGNUP
      else {

        await authAPI.post("/register", {
          full_name: form.full_name,
          email: form.email,
          password: form.password,
          role: form.role,
        });

        toast("Signup Successful");

        setIsLogin(true);
      }

      // RESET FORM
      setForm({
        full_name: "",
        email: "",
        password: "",
        role: "user",
      });

    } catch (error) {

      toast(
        error.response?.data?.message ||
        "Something went wrong"
      );

    }
  };

  if (!show) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl p-8 bg-blue-800"
      >

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-white text-xl hover:bg-gray-400 h-8 w-8 rounded-full transition"
        >
          ✕
        </button>

        {/* Logo */}
        <div className="text-center">
          <img
            src="src/assets/images/Mobile_Logo_White_New-D_kgI1ek.svg"
            alt="logo"
            className="mx-auto h-12 mb-4"
          />

          <p className="text-gray-200 mt-1">
            {isLogin
              ? "Login to continue"
              : "Signup to get started"}
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
        >

          {/* Full Name */}
          {!isLogin && (
            <div>
              <label className="text-sm text-gray-100">
                Full Name
              </label>

              <input
                type="text"
                value={form.full_name}
                placeholder="Enter your name"
                className="input-auth"
                onChange={(e) =>
                  setForm({
                    ...form,
                    full_name: e.target.value,
                  })
                }
              />
            </div>
          )}

          {/* Email */}
          <div>
            <label className="text-sm text-gray-100">
              Email
            </label>

            <input
              type="email"
              value={form.email}
              placeholder="Enter your email"
              className="input-auth"
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
            />
          </div>

          {/* Password */}
          <div>

            <div className="flex justify-between">

              <label className="text-sm text-gray-100">
                Password
              </label>

              {isLogin && (
              <span onClick={() => setShowForgotPassword(true)}
              className="text-xs text-indigo-100 cursor-pointer hover:underline">
              Forgot Password?
              </span>
            )}

            </div>

            <input
              type="password"
              value={form.password}
              placeholder="Enter password"
              className="input-auth"
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-white text-indigo-600 font-semibold hover:bg-gray-200 transition shadow-md"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3">

            <div className="flex-1 h-px bg-white/30"></div>

            <span className="text-sm text-gray-200">
              OR
            </span>

            <div className="flex-1 h-px bg-white/30"></div>

          </div>

          {/* Social Buttons */}
          <div className="flex gap-3">

            <button
              type="button"
              className="flex-1 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition"
            >
              Google
            </button>

            <button
              type="button"
              className="flex-1 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition"
            >
              Facebook
            </button>

          </div>

          {/* Toggle Login/Signup */}
          <p className="text-center text-sm text-gray-200 mt-4">

            {isLogin
              ? "Don’t have an account?"
              : "Already have an account?"}

            <span
              onClick={() => setIsLogin(!isLogin)}
              className="text-white font-semibold cursor-pointer hover:underline ml-1"
            >
              {isLogin ? "Sign up" : "Login"}
            </span>

          </p>

        </form>
      </div>
    </div>
  );
}
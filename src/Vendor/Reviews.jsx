import React, { useEffect, useState } from "react";

import axios from "axios";

import {
  Star,
  Search,
  Trash2,
  User,
} from "lucide-react";

import { toast } from "react-toastify";

export default function Reviews() {

  const [reviews, setReviews] = useState([]);

  const [search, setSearch] = useState("");

  // ================= FETCH REVIEWS =================
  useEffect(() => {

    fetchReviews();

  }, []);

  const fetchReviews = async () => {

    try {

      const res = await axios.get(
        "http://localhost:3000/reviews"
      );

      setReviews(res.data);

    } catch (error) {

      console.log(error);

      toast.error("Failed to load reviews");

    }
  };

  // ================= DELETE REVIEW =================
  const handleDelete = async (id) => {

    try {

      await axios.delete(
        `http://localhost:3000/reviews/${id}`
      );

      setReviews(
        reviews.filter((item) => item.id !== id)
      );

      toast.success("Review Deleted");

    } catch (error) {

      console.log(error);

      toast.error("Delete Failed");

    }
  };

  // ================= SEARCH FILTER =================
  const filteredReviews = reviews.filter((item) =>
    item.customer.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* ================= HEADER ================= */}
      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-800">
          Customer Reviews
        </h1>

        <p className="text-gray-500 mt-1">
          Manage product reviews & ratings
        </p>

      </div>

      {/* ================= SEARCH ================= */}
      <div className="bg-white rounded-2xl shadow p-4 mb-6">

        <div className="flex items-center bg-gray-100 rounded-xl px-4 py-3">

          <Search size={20} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search customer..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="bg-transparent outline-none px-3 w-full"
          />

        </div>
      </div>

      {/* ================= REVIEWS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {filteredReviews.length > 0 ? (

          filteredReviews.map((review) => (

            <div
              key={review.id}
              className="bg-white rounded-2xl shadow p-6"
            >

              {/* Customer */}
              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">

                    <User size={22} />

                  </div>

                  <div>

                    <h2 className="font-semibold text-gray-800">
                      {review.customer}
                    </h2>

                    <p className="text-sm text-gray-500">
                      {review.product}
                    </p>

                  </div>

                </div>

                {/* Delete */}
                <button
                  onClick={() =>
                    handleDelete(review.id)
                  }
                  className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
                >

                  <Trash2 size={18} />

                </button>

              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mt-4">

                {[...Array(review.rating)].map(
                  (_, index) => (
                    <Star
                      key={index}
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  )
                )}

              </div>

              {/* Review Message */}
              <p className="text-gray-600 mt-4 leading-relaxed">

                {review.message}

              </p>

              {/* Date */}
              <div className="mt-4 text-sm text-gray-400">

                {review.date}

              </div>

            </div>
          ))

        ) : (

          <div className="col-span-full bg-white rounded-2xl shadow p-10 text-center text-gray-500">

            No Reviews Found

          </div>
        )}

      </div>
    </div>
  );
}
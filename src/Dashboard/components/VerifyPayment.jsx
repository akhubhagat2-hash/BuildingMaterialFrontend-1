import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function VerifyPayment() {
  const [status, setStatus] = useState("loading");
  const [order, setOrder] = useState(null);
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const verify = async () => {
      const paymentId = params.get("payment_id");

      try {
        const res = await fetch(
          `http://localhost:5000/verify-payment?payment_id=${paymentId}`
        );

        const data = await res.json();

        if (data.success) {
          setStatus("success");
          setOrder(data.order);

          
          localStorage.removeItem("cart");
        } else {
          setStatus("failed");
        }
      } catch (err) {
        console.error(err);
        setStatus("failed");
      }
    };

    verify();
  }, []);

  
  if (status === "loading") {
    return (
      <div className="h-screen flex items-center justify-center text-lg text-gray-600">
        Verifying your payment...
      </div>
    );
  }

  
  if (status === "failed") {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-2xl font-bold text-red-500">
          Payment Failed ❌
        </h1>
        <button
          onClick={() => navigate("/checkout")}
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

 
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center w-full max-w-md">

        <h1 className="text-2xl font-bold text-green-600">
          Payment Successful 🎉
        </h1>

        <p className="mt-2 text-gray-600">
          Your order has been placed successfully.
        </p>

        
        {order && (
          <div className="mt-4 text-sm text-gray-700 space-y-1">
            <p><strong>Payment ID:</strong> {order.paymentId}</p>
            <p><strong>Order ID:</strong> {order.orderId}</p>
          </div>
        )}

        
        <div className="mt-6 flex gap-3 justify-center">
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
          >
            Go Home
          </button>

          <button
            onClick={() => navigate("/orders")}
            className="px-4 py-2 border rounded-lg"
          >
            View Orders
          </button>
        </div>

      </div>
    </div>
  );
}
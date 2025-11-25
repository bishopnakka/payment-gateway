import React from "react";
import '../App.css'

function Payment() {
  const loadRazorpay = async () => {
    // 1. Create Razorpay Order from backend
    const res = await fetch("http://localhost:5000/api/payment/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 500 })
    });

    const order = await res.json();

    // 2. Safety check
    if (!window.Razorpay) {
      alert("Razorpay SDK not loaded");
      return;
    }

    // 3. Razorpay options
    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: "INR",
      order_id: order.id,
      name: "Test Payment",
      description: "Testing Razorpay Integration",
      handler: async function (response) {
        // 4. Verify payment
        const verifyRes = await fetch("http://localhost:5000/api/payment/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        });

        const verifyData = await verifyRes.json();

        if (verifyData.success) {
          alert("Payment Verified Successfully!");
        } else {
          alert("Payment Verification Failed!");
        }
      },
      theme: { color: "#3399cc" },
    };

    // 5. Open Razorpay popup
    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <button
      onClick={loadRazorpay}
    >
      Pay Now
    </button>
  );
}

export default Payment;

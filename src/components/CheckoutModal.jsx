import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CheckoutModal = ({ isOpen, onClose, totalAmount, onConfirmPayment }) => {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCardDetails({ ...cardDetails, [name]: value });
  };

  const handlePayment = () => {
    onConfirmPayment();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-lg max-w-md w-full p-6 relative"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4">Checkout</h2>
            <p className="mb-4 font-semibold">Total Amount: ₹{totalAmount.toFixed(2)}</p>

            <div className="mb-4">
              <label className="block mb-1">Payment Method</label>
              <select
                className="w-full border rounded p-2"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="card">Credit/Debit Card</option>
                <option value="upi">UPI</option>
                <option value="netbanking">Net Banking</option>
              </select>
            </div>

            {paymentMethod === "card" && (
              <div className="space-y-2 mb-4">
                <input
                  type="text"
                  name="number"
                  placeholder="Card Number"
                  value={cardDetails.number}
                  onChange={handleInputChange}
                  className="w-full border rounded p-2"
                />
                <input
                  type="text"
                  name="name"
                  placeholder="Card Holder Name"
                  value={cardDetails.name}
                  onChange={handleInputChange}
                  className="w-full border rounded p-2"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    name="expiry"
                    placeholder="MM/YY"
                    value={cardDetails.expiry}
                    onChange={handleInputChange}
                    className="w-1/2 border rounded p-2"
                  />
                  <input
                    type="text"
                    name="cvv"
                    placeholder="CVV"
                    value={cardDetails.cvv}
                    onChange={handleInputChange}
                    className="w-1/2 border rounded p-2"
                  />
                </div>
              </div>
            )}

            <button
              onClick={handlePayment}
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
            >
              Pay Now
            </button>

            <button
              onClick={onClose}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
            >
              ✕
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;

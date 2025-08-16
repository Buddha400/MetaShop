import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const StickyCart = ({ cartItems, onRemoveItem, onUpdateQuantity, onCheckout }) => {
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (total, item) =>
      total +
      item.quantity *
        (item.discount ? (item.price * (100 - item.discount)) / 100 : item.price),
    0
  );

  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-700 transition flex items-center gap-2"
      >
        Cart ({totalItems})
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3 }}
            className="w-72 max-h-96 bg-white shadow-lg rounded-lg p-4 overflow-hidden flex flex-col"
          >
            {cartItems.length === 0 ? (
              <p className="text-gray-500">Your cart is empty.</p>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto pr-1">
                  {cartItems.map((item) => {
                    const discountedPrice = item.discount
                      ? (item.price * (100 - item.discount)) / 100
                      : item.price;

                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        transition={{ duration: 0.2 }}
                        className="flex gap-2 items-center mb-2"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-contain rounded"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src =
                              "https://via.placeholder.com/50x50.png?text=No+Image";
                          }}
                        />
                        <div className="flex-1 text-sm">
                          <h3 className="font-semibold line-clamp-2">{item.name}</h3>
                          <p>₹{discountedPrice.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() =>
                              onUpdateQuantity(
                                item.id,
                                Math.max(1, item.quantity - 1)
                              )
                            }
                            className="bg-gray-200 px-1 rounded hover:bg-gray-300"
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="bg-gray-200 px-1 rounded hover:bg-gray-300"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-red-600 hover:text-red-800 text-xs ml-1"
                        >
                          ✕
                        </button>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="border-t mt-2 pt-2">
                  <p className="font-bold text-sm">Total: ₹{totalPrice.toFixed(2)}</p>
                  <button
                    onClick={onCheckout}
                    className="mt-1 w-full bg-green-600 text-white py-1 rounded hover:bg-green-700 transition text-sm"
                  >
                    Checkout
                  </button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StickyCart;
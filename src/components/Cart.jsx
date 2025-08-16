const Cart = ({ cartItems, onRemoveItem, onUpdateQuantity, isOpen, onClose }) => {
  const totalPrice = cartItems.reduce(
    (total, item) =>
      total +
      item.quantity *
        (item.discount ? (item.price * (100 - item.discount)) / 100 : item.price),
    0
  );

  return (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      ></div>

      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg p-4 z-50 transform transition-transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <h2 className="text-xl font-bold mb-4">My Cart ({cartItems.length})</h2>

        {cartItems.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {cartItems.map((item) => {
              const discountedPrice = item.discount
                ? (item.price * (100 - item.discount)) / 100
                : item.price;

              return (
                <div key={item.id} className="flex gap-3 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-contain rounded"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://via.placeholder.com/100x100.png?text=No+Image";
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold line-clamp-2">{item.name}</h3>
                    <p className="text-gray-600 text-sm">₹{discountedPrice.toFixed(2)}</p>

                    <div className="flex items-center gap-2 mt-1">
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                        }
                        className="bg-gray-200 px-2 rounded hover:bg-gray-300"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="bg-gray-200 px-2 rounded hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Remove
                  </button>
                </div>
              );
            })}

            <div className="border-t mt-4 pt-4">
              <p className="font-bold text-lg">Total: ₹{totalPrice.toFixed(2)}</p>
              <button className="mt-2 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors">
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
import { useState } from "react";
import ProductList from "./components/ProductList";
import StickyCart from "./components/StickyCart";
import CheckoutModal from "./components/CheckoutModal";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateQuantity = (id, quantity) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Cart is empty!");
      return;
    }
    setIsCheckoutOpen(true);
  };

  const handleConfirmPayment = () => {
    alert("Payment successful! Thank you for your order.");
    setCartItems([]);
    setIsCheckoutOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="flex justify-center items-center p-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow">
  <h1 className="text-2xl font-bold text-white">MetaShop</h1>
</header>
      <main className="p-4">
        <ProductList onAddToCart={handleAddToCart} />
      </main>

      <StickyCart
        cartItems={cartItems}
        onRemoveItem={handleRemoveItem}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        totalAmount={cartItems.reduce(
          (total, item) =>
            total +
            item.quantity *
              (item.discount ? (item.price * (100 - item.discount)) / 100 : item.price),
          0
        )}
        onConfirmPayment={handleConfirmPayment}
      />
    </div>
  );
}

export default App;

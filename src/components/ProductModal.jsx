const ProductModal = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white p-2 rounded max-w-xs w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-auto mb-4 rounded"
        />
        <h2 className="font-bold text-xl mb-2">{product.name}</h2>
        <p className="text-gray-700 mb-4">₹{product.price}</p>

        <button
          onClick={() => onAddToCart(product)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full mb-4"
        >
          Add to Cart
        </button>

        <button
          onClick={onClose}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 w-full"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ProductModal;

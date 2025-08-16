const ProductCard = ({ product, onAddToCart, onImageClick }) => {
  const discountedPrice = product.discount
    ? (product.price * (100 - product.discount)) / 100
    : product.price;

  return (
    <div className="border p-4 rounded shadow hover:shadow-xl transition cursor-pointer flex flex-col">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-contain mb-4 transition-transform transform hover:scale-105"
          onClick={onImageClick}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://via.placeholder.com/200x200.png?text=No+Image";
          }}
        />

        {product.discount && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            {product.discount}% OFF
          </div>
        )}
      </div>

      <h2 className="font-semibold text-md mb-1 line-clamp-2">{product.name}</h2>

      <p className="text-gray-600 mb-2">
        {product.discount && (
          <span className="line-through text-gray-400 mr-2">
            ₹{product.price.toFixed(2)}
          </span>
        )}
        <span className="font-bold text-black">₹{discountedPrice.toFixed(2)}</span>
      </p>

      <button
        onClick={() => onAddToCart(product)}
        className="mt-auto bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
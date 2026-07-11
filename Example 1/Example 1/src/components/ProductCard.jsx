function ProductCard({ name, price, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
      <h2 className="text-xl font-bold text-gray-800 mb-2">{name}</h2>
      <p className="text-green-600 font-semibold text-lg mb-3">
        {price.toLocaleString()} تومان
      </p>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

export default ProductCard;

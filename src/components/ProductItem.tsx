import { Product } from "../lib/api";

interface Props {
  product: Product;
}

export default function ProductItem({ product }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl">
      <div className="relative w-full h-48">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-gray-900 truncate">{product.title}</h3>
        <p className="text-gray-700 font-medium">💲{product.price}</p>
        <p className="text-yellow-500 font-semibold">⭐ {product.rating}</p>
        <button className="mt-2 bg-blue-600 text-white text-sm font-medium py-1.5 rounded-lg hover:bg-blue-700 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

import type { ProductType } from "../../types/productCard";

export default function ProductCard({
  id,
  title,
  description,
  images,
  price,
  rating,
} : ProductType) {
  return (
    <div
      key={id}
      className="bg-white rounded-xl shadow-md hover:shadow-2xl overflow-hidden transform transition-all duration-300 hover:-translate-y-1 border border-gray-100"
    >
      {/* Product Image */}
      <div className="relative">
        <img
          src={images?.[0] || "https://placehold.co/600x400?text=No+Image"}
          alt={title}
          className="w-full h-56 object-cover"
        />
        {/* Price Tag Overlay */}
        <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-lg text-sm font-semibold shadow-md">
          ${price}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-1">
          {title}
        </h3>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2">{description}</p>
        {/* Price + Rating */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <span className="text-xl font-semibold text-green-600">${price}</span>
          <div className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="#facc15"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="#facc15"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.48 3.499a.562.562 0 011.04 0l2.195 5.013a.562.562 0 00.475.345l5.28.382a.562.562 0 01.326.987l-4.04 3.516a.562.562 0 00-.18.557l1.18 5.174a.562.562 0 01-.826.61l-4.566-2.621a.562.562 0 00-.56 0l-4.566 2.621a.562.562 0 01-.826-.61l1.18-5.174a.562.562 0 00-.18-.557l-4.04-3.516a.562.562 0 01.326-.987l5.28-.382a.562.562 0 00.475-.345L11.48 3.5z"
              />
            </svg>
            <span className="ml-1 text-gray-700 text-sm font-medium">
              {rating?.rate || 4.5}
            </span>
          </div>
        </div>
        {/* Action Button */}
        <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors duration-300 font-semibold">
          View Details
        </button>
      </div>
    </div>
  );
}

import React from "react";
import { PRODUCTS_URL } from "../utils/app.constants";
import { useEffect, useState } from "react";

const TopProducts = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await fetch(PRODUCTS_URL);
      const json = await response.json();
      setProducts(json.products || []);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto mt-10 px-4">
      <h2 className="text-4xl font-bold mb-8">Top Products</h2>

      {/* Horizontal scrollable container */}
      <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-thin scrollbar-thumb-gray-400">
        {products.map((prod) => (
          <div
            key={prod.id} // Always use unique id, not title
            className="no-scrollbar flex-shrink-0 w-72 h-96 flex flex-col bg-white rounded-lg shadow-md overflow-hidden"
          >
            <div className="h-64 bg-gray-200">
              <img
                src={prod.thumbnail}
                alt={prod.title}
                className="w-full h-full object-cover" // Fixed: object-cover
              />
            </div>

            <div className="p-4 flex flex-col justify-between flex-1">
              <h3 className="font-semibold text-lg line-clamp-2">
                {prod.title}
              </h3>
              <p className="text-2xl font-bold text-green-600 mt-2">
                ${prod.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProducts;

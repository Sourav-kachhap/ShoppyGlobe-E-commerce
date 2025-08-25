import React, { useState, useEffect } from "react";
import ProductItem from "../components/ProductItem";

const ProductList = () => {
  const [productList, setProductList] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProductList(data.products);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to get products");
        setLoading(false);
      });
  }, []);

  // Simple search filter
  const filteredProducts = productList.filter((product) =>
    product.title.toLowerCase().includes(searchText.toLowerCase())
  );

  if (loading)
    return (
      <div className="text-center text-lg font-semibold mt-12">Loading...</div>
    );
  if (error)
    return (
      <div className="text-center text-red-600 font-semibold mt-12">{error}</div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Search Input */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search products"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg shadow-md w-full max-w-md focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
        />
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <ProductItem key={item.id} product={item} />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 font-medium mt-10">
            No products found.
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;

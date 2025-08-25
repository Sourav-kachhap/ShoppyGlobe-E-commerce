import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');
  const { id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    setError('');
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(() => setError('Could not load product.'));
  }, [id]);

  if (error) return <div className="text-red-500 text-center mt-10">{error}</div>;
  if (!product) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Product Image */}
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full md:w-96 h-96 object-cover rounded-lg shadow-lg"
        />
        
        {/* Product Details */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-extrabold mb-4">{product.title}</h1>
            <p className="text-gray-600 mb-6">{product.description}</p>
          </div>
          <div>
            <p className="text-3xl font-semibold mb-4 text-green-700">₹{product.price}</p>
            <button
              onClick={() => dispatch(addToCart(product))}
              className="bg-blue-600 hover:bg-blue-700 transition-colors duration-300 text-white py-3 px-6 rounded-lg font-semibold shadow-md"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

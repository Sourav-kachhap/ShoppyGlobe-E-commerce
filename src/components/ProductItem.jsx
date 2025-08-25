import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { Link } from 'react-router-dom';

const ProductItem = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="border p-2 rounded">
      <Link to={`/product/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} className="w-full h-32 object-cover" />
        <h2 className="font-bold">{product.title}</h2>
        <p>₹{product.price}</p>
      </Link>
      <button
        className="mt-2 bg-blue-500 text-white px-3 my-1 rounded"
        onClick={() => dispatch(addToCart(product))}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductItem;

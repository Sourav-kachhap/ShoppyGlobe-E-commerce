import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../redux/cartSlice';

const Cart = () => {
  const cartItems = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    }
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  if (cartItems.length === 0)
    return <div className="p-8 text-center text-lg">Your cart is empty.</div>;

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6">
      <h2 className="text-3xl font-bold mb-6 text-center sm:text-left">Your Shopping Cart</h2>
      <div className="space-y-6">
        {cartItems.map(item => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row sm:items-center border p-4 rounded shadow-sm"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-48 sm:w-24 sm:h-24 object-cover rounded mb-4 sm:mb-0 sm:mr-6"
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-gray-600">₹{item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center space-x-2 mt-4 sm:mt-0">
              <button
                onClick={() => handleDecrement(item)}
                className="bg-gray-300 text-gray-700 px-3 py-1 rounded hover:bg-gray-400"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="w-8 text-center text-lg">{item.quantity}</span>
              <button
                onClick={() => handleIncrement(item)}
                className="bg-gray-300 text-gray-700 px-3 py-1 rounded hover:bg-gray-400"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="mt-4 sm:mt-0 sm:ml-6 bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
              aria-label="Remove item"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="text-right mt-8 text-xl font-bold">
        Total: ₹{cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2)}
      </div>
    </div>
  );
};

export default Cart;

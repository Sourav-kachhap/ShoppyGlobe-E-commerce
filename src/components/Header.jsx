import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Header = () => {
  const cart = useSelector(state => state.cart);

  return (
    <nav className="flex justify-between bg-gray-800 text-white p-4">
      <Link to="/" className="font-bold text-lg">ShoppyGlobe</Link>
      <div>
        <Link to="/cart" className="mr-4">
          Cart ({cart.length})
        </Link>
      </div>
    </nav>
  );
};
export default Header;

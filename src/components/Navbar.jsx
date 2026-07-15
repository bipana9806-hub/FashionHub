import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import logo from "../assets/logo.png";

import {
  FaHome,
  FaShoppingCart,
  FaClipboardList,
  FaBars,
  FaTimes,
  FaSignInAlt,
} from "react-icons/fa";

export default function Navbar() {
  const { cartItems } = useContext(CartContext);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="FashionHub Logo"
            className="h-16 object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-lg">

          <Link
            to="/"
            className="flex items-center gap-2 hover:text-pink-400 transition"
          >
            <FaHome />
            Home
          </Link>

          <Link
            to="/products"
            className="hover:text-pink-400 transition"
          >
            Products
          </Link>

          <Link
            to="/orders"
            className="flex items-center gap-2 hover:text-pink-400 transition"
          >
            <FaClipboardList />
            Orders
          </Link>

          <Link
            to="/about"
            className="hover:text-pink-400 transition"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="hover:text-pink-400 transition"
          >
            Contact
          </Link>

          <Link
            to="/cart"
            className="flex items-center gap-2 hover:text-pink-400 transition"
          >
            <FaShoppingCart />
            Cart ({cartItems.length})
          </Link>

          <Link
            to="/login"
            className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded-full transition"
          >
            <FaSignInAlt />
            Login
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black px-6 pb-6 flex flex-col gap-5 text-lg">

          <Link
            to="/"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/products"
            onClick={() => setIsOpen(false)}
          >
            Products
          </Link>

          <Link
            to="/orders"
            onClick={() => setIsOpen(false)}
          >
            Orders
          </Link>

          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>

          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>

          <Link
            to="/cart"
            onClick={() => setIsOpen(false)}
          >
            Cart ({cartItems.length})
          </Link>

          <Link
            to="/login"
            onClick={() => setIsOpen(false)}
            className="bg-pink-500 text-center py-3 rounded-xl"
          >
            Login
          </Link>

        </div>
      )}
    </nav>
  );
}
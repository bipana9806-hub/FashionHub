import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
<footer className="bg-gradient-to-r from-black via-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h2 className="text-3xl font-bold text-pink-400 mb-4">
              FashionHub
            </h2>

            <p className="text-gray-300">
              Your one-stop destination for trendy fashion,
              stylish accessories, and premium quality products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2">
              <Link
                to="/"
                className="hover:text-pink-400 transition"
              >
                Home
              </Link>

              <Link
                to="/products"
                className="hover:text-pink-400 transition"
              >
                Products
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
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Connect With Us
            </h3>

            <p className="flex items-center gap-2 text-gray-300 mb-4">
              <FaEnvelope />
              support@fashionhub.com
            </p>

            <div className="flex gap-5 text-2xl">
              <FaFacebook className="cursor-pointer hover:text-blue-500 transition" />

              <FaInstagram className="cursor-pointer hover:text-pink-500 transition" />

              <FaTwitter className="cursor-pointer hover:text-sky-400 transition" />
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>Madhyapur Thimi-02, Bhaktapur</p>
          <p>Contact No: +977-9812345678</p>
        </div>
      </div>
    </footer>
  );
}
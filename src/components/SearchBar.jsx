import { FaSearch } from "react-icons/fa";

export default function SearchBar({
  searchTerm,
  setSearchTerm,
}) {
  return (
    <div className="relative w-full md:w-96">
      <FaSearch className="absolute left-4 top-4 text-gray-500" />

      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(e.target.value)
        }
        className="w-full border border-gray-300 rounded-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 dark:text-white dark:border-gray-700 shadow-md focus:outline-none focus:ring-2 focus:ring-pink-500"
      />
    </div>
  );
}
export default function CategoryFilter({
  selectedCategory,
  setSelectedCategory,
}) {
  const categories = [
    "All",
    "Men",
    "Women",
    "Accessories",
    "Footwear",
  ];

  return (
    <div className="relative w-full md:w-64">
      <select
        value={selectedCategory}
        onChange={(e) =>
          setSelectedCategory(e.target.value)
        }
        className="
          w-full
          appearance-none
          pl-5
          pr-12
          py-3
          rounded-2xl
          border-2
          border-pink-300
          bg-white
          dark:bg-gray-800
          dark:text-white
          dark:border-gray-600
          text-gray-700
          dark:text-white
          font-medium
          shadow-md
          hover:shadow-xl
          hover:border-pink-500
          focus:outline-none
          focus:ring-4
          focus:ring-pink-300
          transition-all
          duration-300
          cursor-pointer
        "
      >
        {categories.map((category) => (
          <option
            key={category}
            value={category}
          >
            {category}
          </option>
        ))}
      </select>

      {/* Custom Dropdown Arrow */}
      <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-pink-500 text-sm">
        ▼
      </div>
    </div>
  );
}
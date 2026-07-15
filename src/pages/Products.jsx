import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import { getProducts } from "../services/api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.log("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "low-high") return a.price - b.price;
      if (sortBy === "high-low") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  // Reset page when search/filter/sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, sortBy]);

  // Pagination Logic
  const indexOfLastProduct =
    currentPage * productsPerPage;

  const indexOfFirstProduct =
    indexOfLastProduct - productsPerPage;

  const currentProducts =
    filteredProducts.slice(
      indexOfFirstProduct,
      indexOfLastProduct
    );

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Heading */}
      <h1 className="text-4xl font-bold text-center mb-2">
        Our Products
      </h1>

      <p className="text-center text-gray-500 mb-8">
        Discover the latest trends in fashion.
      </p>

      {/* Search Filter Sort */}
      <div className="flex flex-col md:flex-row gap-4 items-center mb-8">

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <CategoryFilter
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <div className="relative w-full md:w-60">

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
            className="
              w-full
              appearance-none
              rounded-2xl
              border-2
              border-pink-300
              bg-white
              pl-5
              pr-12
              py-3
              shadow-md
              hover:border-pink-500
              hover:shadow-xl
              focus:outline-none
              focus:ring-4
              focus:ring-pink-300
              transition
            "
          >
            <option value="">
              Sort By
            </option>

            <option value="low-high">
              Price: Low → High
            </option>

            <option value="high-low">
              Price: High → Low
            </option>

            <option value="rating">
              Highest Rating
            </option>

          </select>

          <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-pink-500">
            ▼
          </div>

        </div>

      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex justify-center h-40 items-center">
          <p className="text-xl font-semibold">
            Loading Products...
          </p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center mt-10">
          <h2 className="text-2xl font-semibold">
            No Products Found 😔
          </h2>

          <p className="text-gray-500 mt-2">
            Try another search or category.
          </p>
        </div>
      ) : (
        <>
          {/* Products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

            {currentProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
              />
            ))}

          </div>

        {/* Pagination */}
<div className="flex justify-center items-center gap-3 mt-12 flex-wrap">

  {/* Previous */}
  <button
    onClick={() => setCurrentPage(currentPage - 1)}
    disabled={currentPage === 1}
    className={`px-5 py-2 rounded-full font-medium transition ${
      currentPage === 1
        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
        : "bg-white border border-pink-500 text-pink-600 hover:bg-pink-500 hover:text-white"
    }`}
  >
    ← Previous
  </button>

  {/* Page Numbers */}
  {Array.from({ length: totalPages }).map((_, index) => (
    <button
      key={index}
      onClick={() => setCurrentPage(index + 1)}
      className={`w-11 h-11 rounded-full font-semibold transition-all duration-300 ${
        currentPage === index + 1
          ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg scale-110"
          : "bg-gray-100 hover:bg-pink-100 hover:scale-105"
      }`}
    >
      {index + 1}
    </button>
  ))}

  {/* Next */}
  <button
    onClick={() => setCurrentPage(currentPage + 1)}
    disabled={currentPage === totalPages}
    className={`px-5 py-2 rounded-full font-medium transition ${
      currentPage === totalPages
        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
        : "bg-white border border-pink-500 text-pink-600 hover:bg-pink-500 hover:text-white"
    }`}
  >
    Next →
  </button>

</div>
        </>
      )}
    </div>
  );
}
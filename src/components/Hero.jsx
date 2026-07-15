import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="relative h-[90vh] bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

      {/* Decorative Blur */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 z-10">
        <div className="max-w-2xl text-white">
          {/* Small Badge */}
          <span className="inline-block px-4 py-2 mb-6 rounded-full bg-pink-500/30 backdrop-blur-md border border-white/20 text-sm">
            ✨ New Fashion Collection 2026
          </span>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Fashion That
            <span className="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Defines You
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed">
            Discover trendy clothing, premium footwear, and stylish accessories
            designed to express your unique personality.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link to="/products">
              <button className="px-8 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-pink-500 to-purple-600 shadow-xl hover:scale-105 transition duration-300">
                Shop Now →
              </button>
            </Link>

            <button
              onClick={() => {
                document.getElementById("featured-products")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="px-8 py-4 rounded-full border border-white text-white backdrop-blur-md hover:bg-white hover:text-black transition duration-300"
            >
              Explore Collection
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

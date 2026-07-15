export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="h-[60vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="bg-black/60 w-full h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 text-white text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About FashionHub
            </h1>

            <p className="text-lg md:text-xl max-w-3xl mx-auto">
              Bringing you the latest fashion trends with
              quality, style, and affordability all in one
              place.
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
          Who We Are
        </h2>

        <p className="text-lg text-gray-600 dark:text-gray-300 text-center max-w-4xl mx-auto leading-8">
          FashionHub is an online fashion platform dedicated
          to providing trendy clothing, stylish accessories,
          and premium footwear for everyone. Our mission is
          to make fashion accessible, affordable, and
          enjoyable for all customers.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              To deliver fashionable products with exceptional
              quality and customer satisfaction.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-4">
              Our Vision
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              To become a leading online fashion destination
              recognized worldwide.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-4">
              Our Values
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Quality, innovation, customer satisfaction, and
              sustainable fashion practices.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
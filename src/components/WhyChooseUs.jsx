import {
  FaTruck,
  FaLock,
  FaStar,
  FaUndo,
} from "react-icons/fa";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <FaTruck />,
      title: "Fast Delivery",
      description: "Quick and reliable delivery to your doorstep.",
    },
    {
      icon: <FaLock />,
      title: "Secure Payment",
      description: "100% secure and trusted payment methods.",
    },
    {
      icon: <FaStar />,
      title: "Premium Quality",
      description: "High-quality fashion products at affordable prices.",
    },
    {
      icon: <FaUndo />,
      title: "Easy Returns",
      description: "Simple return policy for customer satisfaction.",
    },
  ];

  return (
    <section className="py-16 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4">
          Why Choose FashionHub?
        </h2>

        <p className="text-center text-gray-500 dark:text-gray-300 mb-10">
          We provide the best shopping experience for our customers.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md text-center hover:scale-105 transition duration-300"
            >
              <div className="text-4xl mb-4 flex justify-center">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-500 dark:text-gray-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
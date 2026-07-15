export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-5xl font-extrabold text-center mb-3 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
Contact Us
</h1>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 rounded"
        />

        <textarea
          rows="5"
          placeholder="Your Message"
          className="w-full border p-3 rounded"
        />

        <button
          className="bg-black text-white px-6 py-3 rounded"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
import { useState } from "react";
import { Link } from "react-router-dom";
export default function Register() {
   const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState(""); 
const handleRegister = (e) => {
  e.preventDefault();

  const users =
    JSON.parse(localStorage.getItem("users")) || [];

  const existingUser = users.find(
    (user) => user.email === email
  );

  if (existingUser) {
    alert("Email already registered!");
    return;
  }

  const newUser = {
    name,
    email,
    password,
  };

  users.push(newUser);

  localStorage.setItem(
    "users",
    JSON.stringify(users)
  );

  alert("Registration Successful!");
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

        <h1 className="text-4xl font-bold text-center mb-2">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Join FashionHub Today!
        </p>

        <form
  onSubmit={handleRegister}
  className="space-y-5"
>
          <div>
            <label className="block font-semibold mb-2">
              Full Name
            </label>

            <input
  type="text"
  placeholder="Enter your full name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
/>
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Email
            </label>

           <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
/>
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Password
            </label>

            <input
  type="password"
  placeholder="Create a password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
/>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            Create Account
          </button>

        </form>

        <p className="text-center mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-pink-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}
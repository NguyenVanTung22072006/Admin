import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface User {
  email: string;
  password: string;
}

export default function SignIn() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please enter complete information!");
      return;
    }

    if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      toast.error("Email is not in the correct format!");
      return;
    }

    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");

    const user = users.find(
      (u: User) => u.email === email && u.password === password
    );

    if (!user) {
      toast.error("Email or password incorrect!");
      return;
    }

    toast.success("Login successful!");
    setTimeout(() => {
      navigate("/user/information");
    }, 1200);
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://www.bitcoinsistemi.com/wp-content/uploads/2023/01/binance-bnb.jpg')",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md w-96"
      >
        <h2 className="text-2xl font-roboto mb-6 text-center">Sign In</h2>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Email here ..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="mb-6">
          <input
            type="password"
            placeholder="Password here ..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition"
        >
          Sign In
        </button>

        <ToastContainer />

        <p className="text-center text-sm mt-4">
          Don't have an account?{" "}
          <a href="/signup" className="text-blue-600 hover:underline">
            Sign Up Now
          </a>
        </p>
      </form>
    </div>
  );
}

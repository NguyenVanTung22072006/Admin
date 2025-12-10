import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      toast.error("Please enter complete information");
      return;
    }

    if (username === "admin" && password === "123456") {
      localStorage.setItem("isAdminLoggedIn", "true");

      if (rememberMe) {
        localStorage.setItem("adminLogin", JSON.stringify({ username }));
      }

      toast.success("Login successful");

      setTimeout(() => navigate("/admin"), 1000);
    } else {
      toast.error("Incorrect username or password");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-white">
      <form
        onSubmit={handleLogin}
        className="w-[380px] bg-white p-4 rounded-lg shadow-md text-center"
      >
        <img
          src="https://vivutoday.com/wp-content/uploads/2023/08/logo-vivutoday-moi.png"
          className="mx-auto h-12 mb-4"
        />

        <p className="text-gray-600 mb-6">Please sign in</p>

        <input
          type="text"
          placeholder="Enter username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 border rounded-md mb-4 focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="password"
          placeholder="Enter password..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border rounded-md mb-4 focus:ring-2 focus:ring-indigo-500"
        />

        <div className="flex justify-between items-center text-sm mb-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
            />
            Remember me
          </label>
        </div>

        <button className="w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700">
          Sign in
        </button>

        <ToastContainer />

        <p className="text-gray-400 text-xs mt-6">© 2025 - Admin Panel</p>
      </form>
    </div>
  );
}

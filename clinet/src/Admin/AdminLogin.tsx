import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface AdminAccount {
  username: string;
  password: string;
}

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [rememberMe, setRememberMe] = useState<boolean>(false);

  const adminAccount: AdminAccount = {
    username: "admin",
    password: "123456",
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      toast.error("Please enter complete information");
      return;
    }

    if (
      username === adminAccount.username &&
      password === adminAccount.password
    ) {
      localStorage.setItem("isAdminLoggedIn", "true");

      if (rememberMe) {
        localStorage.setItem("adminLogin", JSON.stringify({ username }));
      }

      toast.success("Login successful");

      setTimeout(() => {
        navigate("/admin/dashboard");
      }, 1200);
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
        <h1 className="text-3xl font-roboto mb-2">
          <span className="text-black">Financial</span>{" "}
          <span className="text-indigo-600">Manager</span>
        </h1>
        <p className="text-gray-600 mb-6">Please sign in</p>

        <div className="mb-4 text-left">
          <input
            type="text"
            placeholder="Please enter your username ..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 border-gray-300"
          />
        </div>

        <div className="mb-4 text-left">
          <input
            type="password"
            placeholder="Please enter your password ..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 border-gray-300"
          />
        </div>

        <div className="flex justify-between items-center text-sm mb-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
              className="accent-indigo-600"
            />
            Remember me
          </label>
          <p>
            Don't have an account,{" "}
            <a className="text-indigo-600 hover:underline" href="#">
              click here !
            </a>
          </p>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700 transition"
        >
          Sign in
        </button>

        <ToastContainer />

        <p className="text-gray-400 text-xs mt-6">© 2025 - Admin Panel</p>
      </form>
    </div>
  );
}

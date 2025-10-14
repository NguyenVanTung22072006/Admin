import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  InfoCircleOutlined,
  AppstoreOutlined,
  HistoryOutlined,
  DownOutlined,
  BookOutlined,
  LogoutOutlined,
} from "@ant-design/icons";

export default function UserLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("userLogin");
    navigate("/signin");
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <header className="w-full bg-indigo-700 text-white flex justify-around items-center px-6 py-3 shadow">
        <h1 className="text-sm font-semibold flex items-center gap-2">
          <BookOutlined className="text-lg" />
          <span>Tài Chính Cá Nhân K24_Rikkei</span>
        </h1>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="flex items-center gap-1 text-sm bg-indigo-600 px-3 py-1.5 rounded-md hover:bg-indigo-500 transition"
          >
            Tài khoản
            <DownOutlined className="text-xs" />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 bg-white text-gray-700 rounded-md shadow border w-36 z-50">
              <button
                onClick={handleLogout}
                className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-gray-100"
              >
                <LogoutOutlined />
                <span>Đăng xuất</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="flex flex-1">
        <aside className="w-1/6 bg-white border-r flex flex-col items-center py-6 gap-3">
          <Link
            to="/user/information"
            className={`flex items-center gap-2 w-4/5 justify-center py-2 border rounded-md text-sm font-medium ${
              location.pathname.includes("information")
                ? "bg-indigo-600 text-white border-indigo-600"
                : "text-gray-800 hover:bg-gray-50 border-gray-300"
            }`}
          >
            <InfoCircleOutlined />
            <span>Information</span>
          </Link>

          <Link
            to="/user/category"
            className={`flex items-center gap-2 w-4/5 justify-center py-2 border rounded-md text-sm font-medium ${
              location.pathname.includes("category")
                ? "bg-indigo-600 text-white border-indigo-600"
                : "text-gray-800 hover:bg-gray-50 border-gray-300"
            }`}
          >
            <AppstoreOutlined />
            <span>Category</span>
          </Link>

          <Link
            to="/user/history"
            className={`flex items-center gap-2 w-4/5 justify-center py-2 border rounded-md text-sm font-medium ${
              location.pathname.includes("history")
                ? "bg-indigo-600 text-white border-indigo-600"
                : "text-gray-800 hover:bg-gray-50 border-gray-300"
            }`}
          >
            <HistoryOutlined />
            <span>History</span>
          </Link>
        </aside>

        <main className="flex-1 px-10 py-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
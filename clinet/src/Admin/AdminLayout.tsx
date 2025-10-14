import { useState } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import {
  UserOutlined,
  DashboardOutlined,
  TeamOutlined,
  AppstoreOutlined,
  LogoutOutlined,
} from "@ant-design/icons";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="w-64 bg-white border-r p-4 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-roboto mb-6">
            <span className="text-black">Financial</span>{" "}
            <span className="text-indigo-600">Manager</span>
          </h1>

          <nav className="space-y-2">
            <button
              className="w-full text-left px-3 py-2 rounded-md bg-indigo-50 text-indigo-600 font-roboto flex items-center gap-2"
              onClick={() => navigate("/admin/dashboard")}
            >
              <AppstoreOutlined />
              <span>Dashboard</span>
            </button>

            <button
              className="w-full text-left px-3 py-2 rounded-md hover:bg-indigo-50 flex items-center gap-2"
              onClick={() => navigate("/admin/users")}
            >
              <TeamOutlined />
              <span>Users</span>
            </button>

            <button
              className="w-full text-left px-3 py-2 rounded-md hover:bg-indigo-50 flex items-center gap-2"
              onClick={() => navigate("/admin/category")}
            >
              <DashboardOutlined />
              <span>Category</span>
            </button>
          </nav>
        </div>

        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="flex items-center gap-2 text-red-600 hover:text-red-700 font-roboto px-2 py-2"
        >
          <LogoutOutlined />
          <span>Sign out</span>
        </button>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="h-12 bg-white border-b shadow-sm flex justify-end items-center px-6">
          <UserOutlined className="text-2xl text-gray-600 hover:text-indigo-600 cursor-pointer" />
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </div>
      </div>

      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-80 text-center shadow-lg">
            <h2 className="text-lg font-roboto mb-4">
              Are you sure you want to log out?
            </h2>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

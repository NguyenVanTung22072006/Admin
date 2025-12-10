import { useState } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { UserOutlined, LogoutOutlined } from "@ant-design/icons";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-4 flex flex-col justify-between">
        <div>
          <img
            src="https://vivutoday.com/wp-content/uploads/2023/08/logo-vivutoday-moi.png"
            className="h-12 mb-6"
          />

          <nav className="space-y-2">
            <button className="w-full px-3 py-2 text-left bg-indigo-50 text-indigo-600 rounded-md">
              Chức năng 1
            </button>
            <button className="w-full px-3 py-2 text-left hover:bg-indigo-50 rounded-md">
              Chức năng 2
            </button>
            <button className="w-full px-3 py-2 text-left hover:bg-indigo-50 rounded-md">
              Chức năng 3
            </button>
          </nav>
        </div>

        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="flex items-center gap-2 text-red-600 px-2 py-2 hover:text-red-700"
        >
          <LogoutOutlined />
          Sign out
        </button>
      </aside>

      {/* Content Area */}
      <div className="flex-1 flex flex-col">
        <div className="h-12 bg-white border-b shadow-sm flex justify-end items-center px-6">
          <UserOutlined className="text-2xl text-gray-600 cursor-pointer" />
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </div>
      </div>

      {/* Logout Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-80 text-center shadow-lg">
            <h2 className="text-lg mb-4">Are you sure you want to log out?</h2>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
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

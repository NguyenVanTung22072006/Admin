import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import SignUpUser from "./User/SignUnUser";
import SignInUser from "./User/SignInUser";

import AdminLogin from "./Admin/AdminLogin";
import AdminLayout from "./Admin/AdminLayout";
import UsersPage from "./Admin/UsersPage";
import CategoryPage from "./Admin/CategoryPage";

import UserLayout from "./User/UserLayout";
import Information from "./User/Information";
import Category from "./User/Category";
import History from "./User/History";

import ProtectedRoute from "./route/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SignInUser />} />
        <Route path="/signin" element={<SignInUser />} />
        <Route path="/signup" element={<SignUpUser />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<h1>Dashboard</h1>} />
          <Route path="users" element={<UsersPage />} />
          <Route path="category" element={<CategoryPage />} />
        </Route>

        <Route
          path="/user"
          element={
            <ProtectedRoute>
              <UserLayout />
            </ProtectedRoute>
          }
        >
          <Route path="information" element={<Information />} />
          <Route path="category" element={<Category />} />
          <Route path="history" element={<History />} />
        </Route>

        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </Router>
  );
}

export default App;
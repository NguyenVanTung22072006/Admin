import { useEffect, useState } from "react";
import {
  DollarOutlined,
  CalendarOutlined,
  EditOutlined,
  DeleteOutlined,
  SaveOutlined,
  AppstoreOutlined,
} from "@ant-design/icons";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Budget {
  id: number;
  month: string;
  amount: number;
}

interface CategoryItem {
  id: number;
  categoryId: number;
  budget: number;
  name: string;
}

interface MonthlyCategory {
  id: number;
  month: string;
  categories: CategoryItem[];
}

export default function Category() {
  const [data, setData] = useState<MonthlyCategory[]>([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [name, setName] = useState("");
  const [limit, setLimit] = useState<number | "">("");
  const [editing, setEditing] = useState<CategoryItem | null>(null);
  const [budgets, setBudgets] = useState<Budget[]>([]);

  const [deleteTarget, setDeleteTarget] = useState<CategoryItem | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const API_CATEGORIES = "http://localhost:3000/monthlyCategories";
  const API_BUDGETS = "http://localhost:3000/monthlyBudgets";

  const currentBudgetItem = budgets.find((item) => item.month === selectedMonth);
  const remaining = currentBudgetItem ? currentBudgetItem.amount : 0;

  useEffect(() => {
    fetch(API_CATEGORIES)
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch(() => toast.error("Không thể tải dữ liệu từ server"));

    fetch(API_BUDGETS)
      .then((res) => res.json())
      .then((data) => setBudgets(data))
      .catch(() => toast.error("Không thể tải dữ liệu ngân sách"));
  }, []);

  const handleSave = async () => {
    if (!selectedMonth) return toast.error("Vui lòng chọn tháng");
    if (!name.trim()) return toast.error("Vui lòng nhập tên danh mục");
    if (!limit || limit <= 0) return toast.error("Vui lòng nhập mức tiền hợp lệ");

    const monthData = data.find((m) => m.month === selectedMonth);
    if (!currentBudgetItem) return toast.error("Vui lòng thiết lập ngân sách trước");

    if (Number(limit) > remaining) {
      return toast.error("Số tiền giới hạn không được lớn hơn số tiền còn lại");
    }

    if (editing) {
      if (!monthData) return;

      const oldBudget = editing.budget;
      const newBudget = Number(limit);
      const budgetDifference = newBudget - oldBudget;

      if (remaining - budgetDifference < 0) {
        return toast.error("Số tiền giới hạn không được vượt quá số tiền còn lại");
      }

      const updatedCategories = monthData.categories.map((c) =>
        c.id === editing.id ? { ...c, name, budget: newBudget } : c
      );

      const updatedMonth = { ...monthData, categories: updatedCategories };

      await fetch(`${API_CATEGORIES}/${monthData.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedMonth),
      });

      if (currentBudgetItem) {
        const updatedBudget = { ...currentBudgetItem, amount: remaining - budgetDifference };
        await fetch(`${API_BUDGETS}/${currentBudgetItem.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedBudget),
        });
        setBudgets(budgets.map((b) => (b.id === currentBudgetItem.id ? updatedBudget : b)));
      }

      setData(data.map((m) => (m.id === monthData.id ? updatedMonth : m)));
      setEditing(null);
      toast.success("Cập nhật danh mục thành công");
    } else {
      const newCategory: CategoryItem = {
        id: Date.now(),
        categoryId: Date.now(),
        name,
        budget: Number(limit),
      };

      if (remaining - Number(limit) < 0) {
        return toast.error("Số tiền giới hạn không được vượt quá số tiền còn lại");
      }

      if (monthData) {
        const updatedMonth = {
          ...monthData,
          categories: [...monthData.categories, newCategory],
        };

        await fetch(`${API_CATEGORIES}/${monthData.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedMonth),
        });

        if (currentBudgetItem) {
          const updatedBudget = { ...currentBudgetItem, amount: remaining - Number(limit) };
          await fetch(`${API_BUDGETS}/${currentBudgetItem.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedBudget),
          });
          setBudgets(budgets.map((b) => (b.id === currentBudgetItem.id ? updatedBudget : b)));
        }

        setData(data.map((m) => (m.id === monthData.id ? updatedMonth : m)));
      } else {
        const newMonth: MonthlyCategory = {
          id: Date.now(),
          month: selectedMonth,
          categories: [newCategory],
        };

        const res = await fetch(API_CATEGORIES, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newMonth),
        });
        const saved = await res.json();

        if (currentBudgetItem) {
          const updatedBudget = { ...currentBudgetItem, amount: remaining - Number(limit) };
          await fetch(`${API_BUDGETS}/${currentBudgetItem.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedBudget),
          });
          setBudgets(budgets.map((b) => (b.id === currentBudgetItem.id ? updatedBudget : b)));
        }

        setData([...data, saved]);
      }

      toast.success("Thêm danh mục thành công");
    }

    setName("");
    setLimit("");
  };

  const handleEdit = (category: CategoryItem) => {
    setEditing(category);
    setName(category.name);
    setLimit(category.budget);
  };

  const openDeleteModal = (category: CategoryItem) => {
    setDeleteTarget(category);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const id = deleteTarget.id;

    const monthData = data.find((m) => m.month === selectedMonth);
    if (!monthData) return;

    const updatedCategories = monthData.categories.filter((c) => c.id !== id);
    const updatedMonth = { ...monthData, categories: updatedCategories };

    await fetch(`${API_CATEGORIES}/${monthData.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedMonth),
    });

    if (currentBudgetItem) {
      const updatedBudget = { ...currentBudgetItem, amount: remaining + deleteTarget.budget };
      await fetch(`${API_BUDGETS}/${currentBudgetItem.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedBudget),
      });
      setBudgets(budgets.map((b) => (b.id === currentBudgetItem.id ? updatedBudget : b)));
    }

    setData(data.map((m) => (m.id === monthData.id ? updatedMonth : m)));

    toast.success(`Đã xóa danh mục "${deleteTarget.name}"`);
    setShowDeleteConfirm(false);
    setDeleteTarget(null);
  };

  const filteredCategories =
    data.find((m) => m.month === selectedMonth)?.categories || [];

  return (
    <div className="flex flex-col items-center text-center">
      <div className="bg-indigo-600 text-white px-8 py-4 rounded-xl shadow-md w-3/4 mb-8">
        <p className="text-lg font-semibold flex items-center justify-center gap-2">
          <AppstoreOutlined />
          Quản lý danh mục chi tiêu
        </p>
        <p className="text-sm opacity-90">
          Theo dõi và quản lý từng khoản chi tiêu của bạn
        </p>
      </div>

      <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
        <DollarOutlined className="text-indigo-600" />
        Quản Lý Tài Chính Cá Nhân
      </h2>

      <div className="bg-white w-3/4 py-4 mb-5 rounded-lg shadow text-green-600 font-medium">
        Số tiền còn lại: {remaining.toLocaleString()} VND
      </div>

      <div className="bg-white w-3/4 py-4 mb-5 rounded-lg shadow flex flex-col md:flex-row items-center justify-center gap-3">
        <label className="flex items-center gap-2 text-gray-600 text-sm">
          <CalendarOutlined /> Chọn tháng:
        </label>
        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="bg-white w-3/4 py-4 mb-5 rounded-lg shadow flex flex-col md:flex-row items-center justify-center gap-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tên danh mục (VD: Ăn uống, Mua sắm)"
          className="border border-gray-300 rounded-md px-3 py-2 w-48 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="number"
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          placeholder="Giới hạn (VND)"
          className="border border-gray-300 rounded-md px-3 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-500 transition flex items-center gap-2"
        >
          <SaveOutlined />
          {editing ? "Lưu thay đổi" : "Thêm danh mục"}
        </button>
      </div>

      <div className="bg-white w-3/4 py-6 px-6 rounded-lg shadow-md mt-4">
        <h3 className="text-lg font-semibold text-indigo-600 mb-4 flex items-center gap-2">
          <DollarOutlined />
          Danh sách danh mục ({selectedMonth || "Chưa chọn tháng"})
        </h3>

        {filteredCategories.length === 0 ? (
          <p className="text-gray-500 italic">
            Chưa có danh mục nào cho tháng này
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredCategories.map((item) => (
              <div
                key={item.id}
                className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
              >
                <p className="font-semibold text-gray-800">{item.name}</p>
                <p className="text-sm text-gray-500">
                  Giới hạn: {item.budget.toLocaleString()} VND
                </p>
                <div className="flex justify-center gap-3 mt-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <EditOutlined />
                  </button>
                  <button
                    onClick={() => openDeleteModal(item)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <DeleteOutlined />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-80 text-center shadow-lg">
            <h2 className="text-lg font-semibold mb-4">
              Xác nhận xóa danh mục
            </h2>
            <p className="text-gray-600 mb-5">
              Bạn có chắc muốn xóa danh mục{" "}
              <span className="font-semibold text-red-600">
                {deleteTarget?.name}
              </span>
              ?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300"
              >
                Hủy
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 text-white"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer position="top-center" />
    </div>
  );
}
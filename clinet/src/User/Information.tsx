import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  CalendarOutlined,
  DollarOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  ManOutlined,
  SaveOutlined,
  EditOutlined,
  LockOutlined,
  LineChartOutlined,
} from "@ant-design/icons";

interface Budget {
  id: number;
  month: string;
  amount: number;
}

export default function Information() {
  const [selectedMonth, setSelectedMonth] = useState("");
  const [budget, setBudget] = useState<number | "">("");
  const [budgets, setBudgets] = useState<Budget[]>([]);

  const API_BUDGETS = "http://localhost:3000/monthlyBudgets";

  useEffect(() => {
    fetch(API_BUDGETS)
      .then((res) => res.json())
      .then((data) => setBudgets(data))
      .catch(() => toast.error("Không thể tải dữ liệu ngân sách"));
  }, []);

  const currentBudget = budgets.find((item) => item.month === selectedMonth);
  const remaining = currentBudget ? currentBudget.amount : 0;

  const handleSave = async () => {
    if (!selectedMonth) {
      toast.error("Vui lòng chọn tháng");
      return;
    }
    if (!budget || budget <= 0) {
      toast.error("Vui lòng nhập số tiền");
      return;
    }

    const existingBudget = budgets.find((item) => item.month === selectedMonth);

    let updatedBudgets;
    if (existingBudget) {
      const updatedItem = { ...existingBudget, amount: Number(budget) };
      await fetch(`${API_BUDGETS}/${existingBudget.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedItem),
      });
      updatedBudgets = budgets.map((item) =>
        item.month === selectedMonth ? updatedItem : item
      );
    } else {
      const newItem = { month: selectedMonth, amount: Number(budget) };
      const res = await fetch(API_BUDGETS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItem),
      });
      const savedItem = await res.json();
      updatedBudgets = [...budgets, savedItem];
    }

    setBudgets(updatedBudgets);
    setBudget("");
    toast.success("Lưu ngân sách thành công!");
  };

  return (
    <div className="flex flex-col items-center text-center">
      <div className="bg-indigo-600 text-white px-8 py-4 rounded-xl shadow-md w-3/4 mb-8">
        <p className="text-lg font-semibold flex items-center justify-center gap-2">
          <LineChartOutlined />
          Kiểm soát chi tiêu thông minh
        </p>
        <p className="text-sm opacity-90">
          Theo dõi ngân sách và thu chi hàng tháng dễ dàng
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
        <label className="flex items-center gap-2 text-gray-600 text-sm">
          <DollarOutlined /> Ngân sách tháng:
        </label>
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          placeholder="VD: 5000000"
          className="border border-gray-300 rounded-md px-3 py-2 w-48 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-500 transition flex items-center gap-2"
        >
          <SaveOutlined />
          Lưu
        </button>
      </div>

      <div className="bg-white w-3/4 py-6 px-6 rounded-lg shadow-md mt-4">
        <h3 className="text-lg font-semibold text-indigo-600 mb-4 flex items-center gap-2">
          <UserOutlined />
          Quản Lý Thông Tin Cá Nhân
        </h3>

        <div className="grid grid-cols-2 gap-4 mb-6 text-left">
          <div>
            <label className="text-sm font-medium flex items-center gap-2">
              <UserOutlined /> Name *
            </label>
            <input
              type="text"
              defaultValue="Nguyen Van A"
              className="w-full border rounded-md px-3 py-2 mt-1"
            />
          </div>
          <div>
            <label className="text-sm font-medium flex items-center gap-2">
              <MailOutlined /> Email *
            </label>
            <input
              type="email"
              defaultValue="nguyenvana@gmail.com"
              className="w-full border rounded-md px-3 py-2 mt-1"
            />
          </div>
          <div>
            <label className="text-sm font-medium flex items-center gap-2">
              <PhoneOutlined /> Phone *
            </label>
            <input
              type="text"
              defaultValue="0987654321"
              className="w-full border rounded-md px-3 py-2 mt-1"
            />
          </div>
          <div>
            <label className="text-sm font-medium flex items-center gap-2">
              <ManOutlined /> Gender *
            </label>
            <input
              type="text"
              defaultValue="Male"
              className="w-full border rounded-md px-3 py-2 mt-1"
            />
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <button className="border border-indigo-500 text-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-50 flex items-center gap-2">
            <EditOutlined />
            Change Information
          </button>
          <button className="border border-indigo-500 text-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-50 flex items-center gap-2">
            <LockOutlined />
            Change Password
          </button>
        </div>
      </div>

      <ToastContainer position="top-center" />
    </div>
  );
}
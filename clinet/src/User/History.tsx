import { useEffect, useState } from "react";
import {
  DollarOutlined,
  CalendarOutlined,
  DeleteOutlined,
  SearchOutlined,
  FileTextOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined
} from "@ant-design/icons";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Transaction {
  id: number;
  createdDate: string;
  total: number;
  description: string;
  categoryId: number;
  monthlyCategoryId: number;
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

interface Budget {
  id: number;
  month: string;
  amount: number;
}

export default function History() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [monthlyCategories, setMonthlyCategories] = useState<MonthlyCategory[]>([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [amount, setAmount] = useState<number | "">("");
  const [note, setNote] = useState("");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Transaction | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const itemsPerPage = 5;
  const API_TRANSACTIONS = "http://localhost:3000/transactions";
  const API_MONTHLY_CATEGORIES = "http://localhost:3000/monthlyCategories"; 
  const API_BUDGETS = "http://localhost:3000/monthlyBudgets";

  useEffect(() => {
    fetch(API_TRANSACTIONS)
      .then((res) => res.json())
      .then((data) => setTransactions(data))
      .catch(() => toast.error("Không thể tải dữ liệu giao dịch"));

    fetch(API_MONTHLY_CATEGORIES)
      .then((res) => res.json())
      .then((data) => setMonthlyCategories(data))
      .catch(() => toast.error("Không thể tải danh mục"));

    fetch(API_BUDGETS)
      .then((res) => res.json())
      .then((data) => setBudgets(data))
      .catch(() => toast.error("Không thể tải dữ liệu ngân sách"));
  }, []);

  const currentBudgetItem = budgets.find((item) => item.month === selectedMonth);
  const remaining = currentBudgetItem ? currentBudgetItem.amount : 0;

  const currentMonthlyCategory = monthlyCategories.find((mc) => mc.month === selectedMonth);
  const currentMonthlyCategoryId = currentMonthlyCategory ? currentMonthlyCategory.id : null;

  const handleAdd = async () => {
    if (!selectedMonth) return toast.error("Vui lòng chọn tháng");
    if (!amount || amount <= 0) return toast.error("Vui lòng nhập số tiền hợp lệ");
    if (!selectedCategoryId) return toast.error("Vui lòng chọn danh mục");

    const newTransaction: Transaction = {
      id: Date.now(),
      createdDate: new Date().toISOString(),
      total: Number(amount),
      description: note || "Không có ghi chú",
      categoryId: selectedCategoryId,
      monthlyCategoryId: currentMonthlyCategoryId || 1,
    };

    const res = await fetch(API_TRANSACTIONS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTransaction),
    });

    const saved = await res.json();
    setTransactions([...transactions, saved]);
    setAmount("");
    setNote("");
    setSelectedCategoryId(null);
    toast.success("Thêm giao dịch thành công");
  };

  const openDeleteModal = (transaction: Transaction) => {
    setDeleteTarget(transaction);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;

    await fetch(`${API_TRANSACTIONS}/${deleteTarget.id}`, { method: "DELETE" });
    setTransactions(transactions.filter((t) => t.id !== deleteTarget.id));
    toast.success(`Đã xóa giao dịch "${deleteTarget.description}"`);
    setShowDeleteConfirm(false);
    setDeleteTarget(null);
  };

  const filtered = transactions
    .filter((t) => t.monthlyCategoryId === currentMonthlyCategoryId)
    .filter((t) =>
      t.description.toLowerCase().includes(search.toLowerCase().trim())
    )
    .sort((a, b) =>
      sortOrder === "asc" ? a.total - b.total : b.total - a.total
    );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const paginated = filtered.slice(start, start + itemsPerPage);

  const currentMonthlyCategories = currentMonthlyCategory?.categories || [];

  return (
    <div className="flex flex-col items-center text-center min-h-screen bg-gray-100">
      <div className="bg-indigo-600 text-white px-8 py-6 rounded-b-xl shadow-lg w-full max-w-4xl mb-8">
        <p className="text-2xl font-bold flex items-center justify-center gap-3">
          <FileTextOutlined className="text-2xl" />
          Lịch Sử Giao Dịch
        </p>
        <p className="text-sm opacity-80">Theo dõi và kiểm soát chi tiêu hàng tháng</p>
      </div>

      <div className="w-full max-w-4xl">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2 justify-center">
          <DollarOutlined className="text-indigo-600" />
          Quản Lý Tài Chính Cá Nhân
        </h2>

        <div className="bg-white p-4 mb-6 rounded-lg shadow-md text-green-600 font-medium">
          Số tiền còn lại: {remaining.toLocaleString()} VND
        </div>

        <div className="bg-white p-4 mb-6 rounded-lg shadow-md flex flex-col md:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-3">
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
        </div>

        <div className="bg-white p-4 mb-6 rounded-lg shadow-md flex flex-col md:flex-row items-center justify-center gap-4">
          <input
            type="number"
            placeholder="Số tiền"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="border border-gray-300 rounded-md px-3 py-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select
            value={selectedCategoryId || ""}
            onChange={(e) => setSelectedCategoryId(Number(e.target.value) || null)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="" disabled>Chọn danh mục chi tiêu</option>
            {currentMonthlyCategories.map((cat) => (
              <option key={cat.id} value={cat.categoryId}>
                {cat.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Ghi chú"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={handleAdd}
            className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-500 transition w-full md:w-auto"
          >
            Thêm Giao Dịch
          </button>
        </div>

        <div className="bg-white p-4 mb-6 rounded-lg shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
          <h1>Lịch sử giao dịch (theo tháng)</h1>
          <button
            onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
            className="bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-400 transition flex items-center gap-2 w-full md:w-auto"
          >
            {sortOrder === "asc" ? (
              <>
                 Sắp xếp tăng
              </>
            ) : (
              <>
                Sắp xếp giảm
              </>
            )}
          </button>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <input
              type="text"
              placeholder="Tìm nội dung..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <SearchOutlined className="text-indigo-500 text-lg" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
          {paginated.length === 0 ? (
            <p className="text-gray-500 italic text-center py-4">Không có giao dịch nào.</p>
          ) : (
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100 text-gray-700">
                  <th className="py-3 border-b text-left px-4">STT</th>
                  <th className="py-3 border-b text-left px-4">Danh mục</th>
                  <th className="py-3 border-b text-left px-4">Số tiền</th>
                  <th className="py-3 border-b text-left px-4">Ghi chú</th>
                  <th className="py-3 border-b text-left px-4">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((t, index) => (
                  <tr key={t.id} className="hover:bg-gray-50 transition">
                    <td className="border-b py-2 px-4">{start + index + 1}</td>
                    <td className="border-b py-2 px-4">
                      {currentMonthlyCategories.find((c) => c.categoryId === t.categoryId)?.name || "Không rõ"}
                    </td>
                    <td className="border-b py-2 px-4 text-green-600 font-semibold">
                      {t.total.toLocaleString()} VND
                    </td>
                    <td className="border-b py-2 px-4">{t.description}</td>
                    <td className="border-b py-2 px-4">
                      <button
                        onClick={() => openDeleteModal(t)}
                        className="text-red-600 hover:text-red-800 transition"
                      >
                        <DeleteOutlined />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-6">
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border rounded-md hover:bg-gray-100 disabled:opacity-50"
              >
                <ArrowLeftOutlined />
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-4 py-2 border rounded-md ${
                    currentPage === i + 1 ? "bg-indigo-500 text-white" : "hover:bg-gray-100"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border rounded-md hover:bg-gray-100 disabled:opacity-50"
              >
                <ArrowRightOutlined />
              </button>
            </div>
          )}
        </div>

        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg w-80 text-center shadow-lg">
              <h2 className="text-lg font-semibold mb-4">
                Xác nhận xóa giao dịch
              </h2>
              <p className="text-gray-600 mb-5">
                Bạn có chắc muốn xóa giao dịch{" "}
                <span className="font-semibold text-red-600">
                  {deleteTarget?.description}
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
      </div>

      <ToastContainer position="top-center" />
    </div>
  );
}
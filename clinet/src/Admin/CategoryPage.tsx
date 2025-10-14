import { useEffect, useState } from "react";
import {
  Input,
  Table,
  Button,
  Tag,
  Modal,
  Form,
  Upload,
  message,
} from "antd";
import {
  EditOutlined,
  PlusOutlined,
  UploadOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

interface Category {
  id: number;
  name: string;
  image?: string;
  status?: boolean;
}

export default function CategoryPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(8);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [form] = Form.useForm();

  const fetchCategories = async (searchTerm = "") => {
    try {
      const query = searchTerm ? `?q=${encodeURIComponent(searchTerm)}` : "";
      const res = await fetch(`http://localhost:3000/categories${query}`);
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  const [debouncedSearch, setDebouncedSearch] = useState(search);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300); 
    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    setPage(1);
    fetchCategories(debouncedSearch);
  }, [debouncedSearch]);
  const filtered = categories;
  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + limit);

  const totalPages = Math.max(1, Math.ceil(filtered.length / limit));

  const toggleStatus = async (id: number, current: boolean) => {
    try {
      await fetch(`http://localhost:3000/categories/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: !current }),
      });
      fetchCategories(debouncedSearch);
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const openAddModal = () => {
    setEditingCategory(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const openEditModal = (record: Category) => {
    setEditingCategory(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();

      if (editingCategory) {
        await fetch(`http://localhost:3000/categories/${editingCategory.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        message.success("Cập nhật danh mục thành công");
      } else {
        await fetch("http://localhost:3000/categories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        message.success("Thêm danh mục thành công");
      }

      setIsModalOpen(false);
      fetchCategories(debouncedSearch);
    } catch (err) {
      console.error("Error saving category:", err);
    }
  };

  const paginatedWithKey = paginated.map((rec, idx) => ({
    ...rec,
    _rowKey: `${rec.id ?? "noid"}-${start + idx}`,
  })) as (Category & { _rowKey: string })[];

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal}>
          Add Category
        </Button>

        <Input.Search
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 250 }}
        />
      </div>

      <Table
        bordered
        dataSource={paginatedWithKey}
        pagination={false}
        rowKey="_rowKey"
      >
        <Table.Column
          title="STT"
          render={(_, __, index) => {
            return start + index + 1;
          }}
        />
        <Table.Column title="Name" dataIndex="name" />
        <Table.Column
          title="Image"
          render={(_, record: Category) =>
            record.image ? (
              <img
                src={record.image}
                alt={record.name}
                className="w-12 h-12 object-cover rounded"
              />
            ) : (
              <span className="text-gray-400 italic">No image</span>
            )
          }
        />
        <Table.Column
          title="Status"
          render={(_, record: Category) =>
            record.status ? <Tag color="green">Active</Tag> : <Tag color="red">Inactive</Tag>
          }
        />
        <Table.Column
          title="Actions"
          render={(_, record: Category) => (
            <div className="flex gap-2">
              <Button
                type="text"
                icon={<EditOutlined style={{ color: "#1890ff", fontSize: 18 }} />}
                onClick={() => openEditModal(record)}
              />
              <Button
                type="text"
                onClick={() => toggleStatus(record.id as number, !!record.status)}
                style={{
                  color: record.status ? "red" : "green",
                  fontWeight: 500,
                }}
              >
                {record.status ? "Block" : "Unblock"}
              </Button>
            </div>
          )}
        />
      </Table>

      <div className="flex justify-center gap-2 mt-4">
        <Button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          ←
        </Button>
        {Array.from({ length: totalPages }, (_, i) => (
          <Button
            key={i}
            type={page === i + 1 ? "primary" : "default"}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </Button>
        ))}
        <Button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          →
        </Button>
      </div>

      <Modal
        open={isModalOpen}
        title={editingCategory ? "Edit Category" : "Add Category"}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <Button key="cancel" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>,
          <Button key="save" type="primary" onClick={handleSave}>
            Save
          </Button>,
        ]}
      >
        <Form layout="vertical" form={form}>
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter category name!" }]}
          >
            <Input placeholder="Enter category name" />
          </Form.Item>

          <Form.Item label="Image" name="image">
            <Upload>
              <Button icon={<UploadOutlined />}>Upload</Button>
            </Upload>

            {form.getFieldValue("image") && (
              <div className="mt-2 flex items-center gap-2">
                <img
                  src={form.getFieldValue("image")}
                  alt="preview"
                  className="w-16 h-16 object-cover rounded"
                />
                <Button
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => form.setFieldValue("image", "")}
                />
              </div>
            )}
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

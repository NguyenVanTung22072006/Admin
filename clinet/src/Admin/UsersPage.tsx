import { useEffect, useState } from "react";
import { Input, Table, Tag, Button } from "antd";
import {
  LockOutlined,
  UnlockOutlined,
} from "@ant-design/icons";

interface User {
  id: number;
  fullName: string;
  email: string;
  password: string;
  phone: string;
  gender: boolean;
  status: boolean;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(8);

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:3000/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((u) =>
    u.fullName.toLowerCase().includes(search.toLowerCase())
  );

  const start = (page - 1) * limit;
  const paginatedUsers = filteredUsers.slice(start, start + limit);
  const totalPages = Math.ceil(filteredUsers.length / limit);

  const toggleStatus = async (id: number, currentStatus: boolean) => {
    try {
      await fetch(`http://localhost:3000/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: !currentStatus }),
      });
      fetchUsers();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-roboto mb-4">Users Management</h2>

      <div className="mb-4 flex justify-end">
        <Input.Search
          placeholder="Search here ..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 250 }}
        />
      </div>

      <Table
        bordered
        dataSource={paginatedUsers}
        pagination={false}
        rowKey="id"
      >
        <Table.Column
          title="STT"
          render={(_, __, index) => start + index + 1}
        />
        <Table.Column title="Name" dataIndex="fullName" />
        <Table.Column title="Email" dataIndex="email" />
        <Table.Column title="Phone" dataIndex="phone" />
        <Table.Column
          title="Gender"
          render={(_, record: User) => (record.gender ? "Male" : "Female")}
        />
        <Table.Column
          title="Status"
          render={(_, record: User) =>
            record.status ? (
              <Tag color="green">Active</Tag>
            ) : (
              <Tag color="red">Deactivate</Tag>
            )
          }
        />
        <Table.Column
          title="Actions"
          render={(_, record: User) => (
            <Button
              type="text"
              onClick={() => toggleStatus(record.id, record.status)}
              icon={
                record.status ? (
                  <UnlockOutlined style={{ color: "green", fontSize: 18 }} />
                ) : (
                  <LockOutlined style={{ color: "red", fontSize: 18 }} />
                )
              }
            />
          )}
        />
      </Table>

      <div className="flex justify-center gap-2 mt-4">
        <Button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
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
    </div>
  );
}

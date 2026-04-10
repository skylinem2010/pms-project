"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Plus, ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const roleOptions = ["Admin", "Front Desk", "Housekeeping", "Accounting", "Guest"];

type UserItem = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", email: "", role: "Front Desk", password: "" });
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch("/api/users");
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (error) {
      console.error("Failed to load users", error);
    }
  };

  const filtered = useMemo(
    () => users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.role.toLowerCase().includes(search.toLowerCase())
    ),
    [search, users]
  );

  const addUser = async () => {
    if (!form.name || !form.email || !form.password) {
      setFeedback("กรุณากรอกชื่อ อีเมล และรหัสผ่านก่อนบันทึก");
      return;
    }

    try {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setFeedback(errorData.error || "เกิดข้อผิดพลาดในการสร้างผู้ใช้");
        return;
      }

      setForm({ name: "", email: "", role: "Front Desk", password: "" });
      setFeedback("สร้างผู้ใช้สำเร็จแล้ว");
      await fetchUsers();
    } catch (error) {
      console.error(error);
      setFeedback("ไม่สามารถสร้างผู้ใช้ได้ กรุณาลองใหม่");
    }
  };

  const toggleStatus = (id: string) => {
    setUsers((prev) => prev.map((user) =>
      user.id === id ? { ...user, status: user.status === "Active" ? "Inactive" : "Active" } : user
    ));
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">User Management</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">จัดการผู้ใช้งาน</h1>
            <p className="mt-2 max-w-2xl text-slate-600">ฟีเจอร์จัดการ account, role, และสิทธิ์ใช้งานสำหรับ admin.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button size="sm" variant="secondary">
              <ShieldCheck className="mr-2 h-4 w-4" />
              Admin mode
            </Button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Users Directory</CardTitle>
              <CardDescription>รายชื่อผู้ใช้งานทั้งหมด และสถานะการเข้าใช้งาน.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="w-full sm:max-w-xs">
                  <Label htmlFor="user-search">Search users</Label>
                  <Input
                    id="user-search"
                    placeholder="ค้นหาชื่อ อีเมล หรือ role"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Admin สามารถจัดการสิทธิ์และสถานะได้ทั้งหมด</p>
                </div>
              </div>
              <div className="space-y-4">
                {filtered.map((user) => (
                  <div key={user.id} className="rounded-3xl border border-slate-200 p-5 sm:flex sm:items-center sm:justify-between">
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{user.name}</p>
                      <p className="mt-1 text-sm text-slate-500">{user.email}</p>
                      <p className="mt-2 text-sm text-slate-600">Role: {user.role}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-0">
                      <span className={`rounded-full px-3 py-1 text-sm ${user.status === "Active" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"}`}>
                        {user.status}
                      </span>
                      <Button size="sm" variant="outline" onClick={() => toggleStatus(user.id)}>
                        {user.status === "Active" ? "Disable" : "Enable"}
                      </Button>
                    </div>
                  </div>
                ))}
                {filtered.length === 0 && <p className="text-sm text-slate-500">ไม่พบผู้ใช้งานตามเงื่อนไขที่ระบุ</p>}
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Add a new user</CardTitle>
              <CardDescription>สร้างผู้ใช้งานใหม่และกำหนด role ได้ทันที.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="user-name">Name</Label>
                  <Input
                    id="user-name"
                    value={form.name}
                    placeholder="ชื่อ-สกุล"
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="user-email">Email</Label>
                  <Input
                    id="user-email"
                    type="email"
                    value={form.email}
                    placeholder="email@example.com"
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="user-role">Role</Label>
                  <select
                    id="user-role"
                    className="mt-2 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    value={form.role}
                    onChange={(event) => setForm({ ...form, role: event.target.value })}
                  >
                    {roleOptions.map((role) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="user-password">Password</Label>
                  <Input
                    id="user-password"
                    type="password"
                    value={form.password}
                    placeholder="รหัสผ่านสำหรับ login"
                    onChange={(event) => setForm({ ...form, password: event.target.value })}
                  />
                </div>
                {feedback ? (
                  <p className="text-sm text-slate-600">{feedback}</p>
                ) : null}
                <Button size="lg" className="w-full" onClick={addUser}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create user
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

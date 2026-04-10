"use client";

import { useMemo, useState } from "react";
import { Check, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialGuests = [
  { id: 1, name: "Nicha P.", email: "nicha@example.com", phone: "091-234-5678", type: "VIP" },
  { id: 2, name: "Tawatchai K.", email: "tawatchai@example.com", phone: "083-987-1122", type: "Corporate" },
  { id: 3, name: "Mint S.", email: "mint@example.com", phone: "099-445-2211", type: "Regular" },
];

export default function GuestsPage() {
  const [guests, setGuests] = useState(initialGuests);
  const [form, setForm] = useState({ name: "", email: "", phone: "", type: "Regular" });
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () => guests.filter((guest) => guest.name.toLowerCase().includes(search.toLowerCase()) || guest.email.toLowerCase().includes(search.toLowerCase())),
    [guests, search]
  );

  const createGuest = () => {
    if (!form.name || !form.email) return;
    setGuests((current) => [
      { id: Date.now(), name: form.name, email: form.email, phone: form.phone, type: form.type },
      ...current,
    ]);
    setForm({ name: "", email: "", phone: "", type: "Regular" });
  };

  const removeGuest = (id: number) => {
    setGuests((current) => current.filter((guest) => guest.id !== id));
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Guest CRM</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">Guest Profile Management</h1>
            <p className="mt-2 max-w-2xl text-slate-600">สร้าง แก้ไข และจัดการโปรไฟล์แขกได้ทันที ทั้ง VIP, Corporate และลูกค้าทั่วไป.</p>
          </div>
          <div className="w-full max-w-sm">
            <Label htmlFor="guest-search">Search guests</Label>
            <Input
              id="guest-search"
              placeholder="ค้นหาชื่อหรืออีเมล"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Guest Directory</CardTitle>
              <CardDescription>รายการแขกที่บันทึกไว้และฟิลเตอร์การค้นหา.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filtered.map((guest) => (
                  <div key={guest.id} className="flex flex-col gap-4 rounded-3xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-lg font-semibold">{guest.name}</p>
                      <p className="text-sm text-slate-500">{guest.email} • {guest.phone}</p>
                      <span className="mt-2 inline-flex rounded-full bg-sky-50 px-3 py-1 text-sm text-sky-700">{guest.type}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button variant="secondary" size="sm" onClick={() => removeGuest(guest.id)}>
                        <Trash2 className="h-4 w-4" />
                        ลบ
                      </Button>
                    </div>
                  </div>
                ))}
                {filtered.length === 0 && <p className="text-sm text-slate-500">ไม่พบแขกในระบบตามคำค้นหา.</p>}
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Add Guest</CardTitle>
              <CardDescription>เพิ่มข้อมูลแขกใหม่ด้วยฟอร์มง่ายๆ.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="guest-name">Guest Name</Label>
                  <Input
                    id="guest-name"
                    value={form.name}
                    placeholder="ชื่อเต็ม"
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="guest-email">Email</Label>
                  <Input
                    id="guest-email"
                    type="email"
                    value={form.email}
                    placeholder="email@example.com"
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="guest-phone">Phone</Label>
                  <Input
                    id="guest-phone"
                    type="tel"
                    value={form.phone}
                    placeholder="09x-xxx-xxxx"
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="guest-type">Guest Type</Label>
                  <select
                    id="guest-type"
                    className="mt-2 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    value={form.type}
                    onChange={(event) => setForm({ ...form, type: event.target.value })}
                  >
                    <option>Regular</option>
                    <option>VIP</option>
                    <option>Corporate</option>
                    <option>Travel Agency</option>
                  </select>
                </div>
                <Button size="lg" className="w-full" onClick={createGuest}>
                  <Check className="mr-2 h-4 w-4" />
                  Add guest profile
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

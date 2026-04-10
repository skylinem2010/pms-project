"use client";

import { useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import { CreditCard, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const sampleFolios = [
  {
    id: 1,
    number: "F-001",
    guest: "Nicha P.",
    email: "nicha@example.com",
    total: 7600,
    paid: 4400,
    status: "Open",
    items: [
      { name: "Room charge (3 nights)", qty: 3, price: 1800 },
      { name: "Breakfast buffet", qty: 2, price: 400 },
      { name: "Minibar snacks", qty: 1, price: 200 },
    ],
  },
  {
    id: 2,
    number: "F-002",
    guest: "Tawatchai K.",
    email: "tawatchai@example.com",
    total: 4200,
    paid: 4200,
    status: "Paid",
    items: [
      { name: "Room charge (2 nights)", qty: 2, price: 1400 },
      { name: "Dinner set", qty: 1, price: 1200 },
      { name: "Airport transfer", qty: 1, price: 1600 },
    ],
  },
  {
    id: 3,
    number: "F-003",
    guest: "Mint S.",
    email: "mint@example.com",
    total: 12500,
    paid: 9000,
    status: "Pending",
    items: [
      { name: "Room charge (4 nights)", qty: 4, price: 4000 },
      { name: "Spa package", qty: 1, price: 3000 },
      { name: "Laundry service", qty: 1, price: 1500 },
    ],
  },
];

export default function BillingPage() {
  const { data: session } = useSession();
  const role = session?.user?.role;
  const userEmail = session?.user?.email;
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(
    () => sampleFolios.filter((folio) => statusFilter === "All" || folio.status === statusFilter),
    [statusFilter]
  );

  const visibleFolios = role === "Guest"
    ? sampleFolios.filter((folio) => folio.email === userEmail)
    : filtered;

  const summaryFolios = role === "Guest" ? visibleFolios : filtered;

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Billing</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">Folio & Invoice Studio</h1>
            <p className="mt-2 max-w-2xl text-slate-600">จัดการบิล แสดงยอดค้างชำระ และดูบิลของคุณได้อย่างปลอดภัย.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {role === "Guest" ? (
              <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-700">
                คุณกำลังดูบิลของตัวเองเท่านั้น
              </div>
            ) : (
              ['All', 'Open', 'Pending', 'Paid'].map((status) => (
                <Button
                  key={status}
                  variant={statusFilter === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setStatusFilter(status)}
                >
                  {status}
                </Button>
              ))
            )}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Active folios</CardTitle>
              <CardDescription>สรุปยอดใบแจ้งหนี้และสถานะการชำระเงิน.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {visibleFolios.length === 0 ? (
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center text-slate-600">
                    ไม่มีบิลสำหรับผู้ใช้ของคุณในขณะนี้
                  </div>
                ) : (
                  visibleFolios.map((folio) => (
                    <div key={folio.id} className="rounded-3xl border border-slate-200 p-5 transition hover:border-sky-300">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-sm text-slate-500">Folio {folio.number}</p>
                          <h3 className="mt-1 text-xl font-semibold text-slate-900">{folio.guest}</h3>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`rounded-full px-3 py-1 text-sm ${
                            folio.status === "Paid"
                              ? "bg-emerald-100 text-emerald-800"
                              : folio.status === "Pending"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-sky-100 text-sky-800"
                          }`}>{folio.status}</span>
                          <p className="text-lg font-semibold text-slate-900">฿{folio.total.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="mt-4 space-y-4">
                        <div className="rounded-3xl bg-slate-50 p-4">
                          <p className="text-sm text-slate-500">รายละเอียดรายการที่ซื้อ</p>
                          <div className="mt-4 space-y-3">
                            {folio.items.map((item, index) => (
                              <div key={index} className="flex justify-between gap-4 text-sm text-slate-700">
                                <span>{item.name}</span>
                                <span>{item.qty} x ฿{item.price.toLocaleString()}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-3">
                          <div className="rounded-3xl border border-slate-200 bg-white p-4 text-sm">
                            <p className="text-slate-500">ยอดรวม</p>
                            <p className="mt-2 text-lg font-semibold text-slate-900">฿{folio.total.toLocaleString()}</p>
                          </div>
                          <div className="rounded-3xl border border-slate-200 bg-white p-4 text-sm">
                            <p className="text-slate-500">ชำระแล้ว</p>
                            <p className="mt-2 text-lg font-semibold text-slate-900">฿{folio.paid.toLocaleString()}</p>
                          </div>
                          <div className="rounded-3xl border border-slate-200 bg-white p-4 text-sm">
                            <p className="text-slate-500">คงเหลือ</p>
                            <p className="mt-2 text-lg font-semibold text-slate-900">฿{(folio.total - folio.paid).toLocaleString()}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                          {role !== "Guest" && (
                            <Button variant="secondary" size="sm">
                              <CreditCard className="mr-2 h-4 w-4" />
                              Record payment
                            </Button>
                          )}
                          <Button variant="outline" size="sm" onClick={handlePrint}>
                            <Receipt className="mr-2 h-4 w-4" />
                            Print invoice
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Quick snapshot</CardTitle>
              <CardDescription>ยอดรวมและสถานะบิลล่าสุด.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Outstanding</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900">฿{summaryFolios.filter((folio) => folio.status !== "Paid").reduce((sum, folio) => sum + folio.total, 0).toLocaleString()}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Paid this month</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900">฿{summaryFolios.filter((folio) => folio.status === "Paid").reduce((sum, folio) => sum + folio.total, 0).toLocaleString()}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Recent invoice</p>
                  <p className="mt-2 text-xl font-semibold text-slate-900">{summaryFolios[0]?.number ?? "ไม่มีบิล"}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

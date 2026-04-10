"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialTasks = [
  { id: 1, room: "201", type: "Room Cleaning", assigned: "Ploy", status: "Pending" },
  { id: 2, room: "305", type: "Linen Change", assigned: "Mai", status: "In Progress" },
  { id: 3, room: "410", type: "Inspection", assigned: "Nong", status: "Completed" },
];

export default function HousekeepingPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () => tasks.filter((task) => task.room.includes(search) || task.type.toLowerCase().includes(search.toLowerCase()) || task.assigned.toLowerCase().includes(search.toLowerCase())),
    [tasks, search]
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Housekeeping</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">Housekeeper Dashboard</h1>
            <p className="mt-2 max-w-2xl text-slate-600">ติดตามงานแม่บ้าน ดูสถานะห้อง และมอบหมายงานได้อย่างรวดเร็ว.</p>
          </div>
          <div className="w-full max-w-sm">
            <Label htmlFor="task-search">Search tasks</Label>
            <Input
              id="task-search"
              placeholder="ค้นหาห้องหรือพนักงาน"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <Layers className="h-6 w-6 text-sky-600" />
                  <div>
                    <p className="text-sm text-slate-500">Total tasks</p>
                    <p className="mt-1 text-3xl font-semibold text-slate-900">{tasks.length}</p>
                  </div>
                </div>
              </Card>
              <Card className="border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                  <div>
                    <p className="text-sm text-slate-500">Completed</p>
                    <p className="mt-1 text-3xl font-semibold text-slate-900">{tasks.filter((task) => task.status === "Completed").length}</p>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle>Pending tasks</CardTitle>
                <CardDescription>งานที่ยังต้องดำเนินการสำหรับวันนี้.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filtered.map((task) => (
                    <div key={task.id} className="rounded-3xl border border-slate-200 p-4 sm:flex sm:items-center sm:justify-between sm:gap-4">
                      <div>
                        <p className="font-semibold text-slate-900">Room {task.room} • {task.type}</p>
                        <p className="mt-1 text-sm text-slate-500">Assigned to {task.assigned}</p>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-3 sm:mt-0 sm:w-auto">
                        <span className={`rounded-full px-3 py-1 text-sm ${
                          task.status === "Completed"
                            ? "bg-emerald-100 text-emerald-700"
                            : task.status === "In Progress"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-sky-100 text-sky-700"
                        }`}>{task.status}</span>
                        <Button variant="outline" size="sm" onClick={() =>
                          setTasks((current) => current.map((item) => item.id === task.id ? { ...item, status: item.status === "Completed" ? item.status : "Completed" } : item))
                        }>
                          Mark done
                        </Button>
                      </div>
                    </div>
                  ))}
                  {filtered.length === 0 && <p className="text-sm text-slate-500">ไม่มีงานที่เข้ากับการค้นหา.</p>}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle>Task priorities</CardTitle>
              <CardDescription>จัดลำดับงานแม่บ้านตามระดับความสำคัญ.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                <div className="rounded-3xl bg-sky-50 p-5">
                  <p className="text-sm text-slate-500">High priority</p>
                  <p className="mt-2 text-xl font-semibold text-slate-900">Replace linen in suite 305</p>
                </div>
                <div className="rounded-3xl bg-amber-50 p-5">
                  <p className="text-sm text-slate-500">Medium priority</p>
                  <p className="mt-2 text-xl font-semibold text-slate-900">Deep-clean room 201</p>
                </div>
                <div className="rounded-3xl bg-emerald-50 p-5">
                  <p className="text-sm text-slate-500">Low priority</p>
                  <p className="mt-2 text-xl font-semibold text-slate-900">Inspect minibar stock</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

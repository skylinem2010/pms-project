"use client";

import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const rooms = ["101", "102", "103", "104", "105"];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const sampleSchedule = [
  { room: "101", day: 1, status: "Checked-in", guest: "K. Nicha" },
  { room: "102", day: 2, status: "Reserved", guest: "T. Tawatchai" },
  { room: "104", day: 4, status: "Blocked", guest: "Maintenance" },
  { room: "105", day: 6, status: "Available", guest: "" },
];

export default function CalendarPage() {
  const [weekOffset, setWeekOffset] = useState(0);

  const dates = useMemo(() => {
    const today = new Date();
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() + weekOffset * 7);
    return Array.from({ length: 7 }).map((_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
  }, [weekOffset]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Reservation Calendar</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">มุมมองปฏิทินการจอง</h1>
            <p className="mt-2 max-w-2xl text-slate-600">ดูสถานะห้องแบบรายสัปดาห์พร้อมข้อมูลการเช็คอินและการบล็อกห้อง.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => setWeekOffset((current) => current - 1)}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => setWeekOffset((current) => current + 1)}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle>Week Overview</CardTitle>
            <CardDescription>แสดงสถานะห้องแบบกริดพร้อมรายละเอียดแขกและสถานะการจอง.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <div className="min-w-full rounded-3xl border border-slate-200 bg-slate-50">
                <div className="grid min-w-full grid-cols-[120px_repeat(7,1fr)] border-b border-slate-200 bg-slate-100">
                  <div className="border-r border-slate-200 p-4 text-sm font-semibold text-slate-600">Room</div>
                  {dates.map((date) => (
                    <div key={date.toISOString()} className="border-r border-slate-200 p-4 text-sm text-slate-600">
                      <p>{days[date.getDay() === 0 ? 6 : date.getDay() - 1]}</p>
                      <p className="mt-2 text-lg font-semibold text-slate-900">{date.getDate()}</p>
                    </div>
                  ))}
                </div>

                {rooms.map((room) => (
                  <div key={room} className="grid min-w-full grid-cols-[120px_repeat(7,1fr)] border-b border-slate-200 last:border-b-0">
                    <div className="flex items-center border-r border-slate-200 p-4 text-sm font-semibold text-slate-800">Room {room}</div>
                    {dates.map((date, index) => {
                      const booking = sampleSchedule.find((item) => item.room === room && item.day === (index + 1));
                      const status = booking?.status ?? "Available";
                      return (
                        <div key={`${room}-${index}`} className="border-r border-slate-200 p-3">
                          <div className={`rounded-3xl px-3 py-2 text-sm font-medium ${
                            booking
                              ? booking.status === "Reserved"
                                ? "bg-amber-100 text-amber-900"
                                : booking.status === "Checked-in"
                                ? "bg-sky-100 text-sky-900"
                                : "bg-rose-100 text-rose-900"
                              : "bg-emerald-100 text-emerald-900"
                          }`}>
                            {status}
                          </div>
                          {booking?.guest && <p className="mt-2 text-xs text-slate-600">{booking.guest}</p>}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, UserPlus } from "lucide-react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const roomTypes = ["Deluxe", "Executive", "Suite", "Family"];

const sampleAvailability = [
  { room: "Deluxe 301", type: "Deluxe", price: 2200, status: "Available" },
  { room: "Executive 502", type: "Executive", price: 3200, status: "Limited" },
  { room: "Suite 101", type: "Suite", price: 5200, status: "Booked" },
];

const sampleGuestReservation = {
  room: "Suite 101",
  type: "Suite",
  price: 5200,
  status: "Booked",
  checkIn: "2026-05-20",
  checkOut: "2026-05-23",
  guests: 2,
  guestName: "K. Nicha",
  email: "guest@example.com",
  notes: "Please contact front desk for changes.",
};

export default function BookingPage() {
  const { data: session } = useSession();
  const role = session?.user?.role;

  const [search, setSearch] = useState({
    checkIn: "2026-05-20",
    checkOut: "2026-05-23",
    guests: 2,
    roomType: "Deluxe",
  });
  const [guest, setGuest] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    requests: "",
  });
  const [selectedRoom, setSelectedRoom] = useState(sampleAvailability[0].room);

  const available = useMemo(
    () => sampleAvailability.filter((item) => item.type === search.roomType || search.roomType === "All"),
    [search.roomType]
  );

  const guestReservation = role === "Guest" ? sampleGuestReservation : null;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Booking Studio</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">ระบบจองห้องพัก</h1>
            <p className="mt-2 max-w-2xl text-slate-600">
              ค้นหาห้องว่าง จัดการการจอง และดูความพร้อมใช้งานได้ทันทีในหน้าจอนี้.
            </p>

          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          {role === "Guest" && guestReservation ? (
            <Card className="border-slate-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle>Your reservation</CardTitle>
                <CardDescription>ข้อมูลการจองของคุณเท่านั้น</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                    <p className="text-sm text-slate-500">Guest</p>
                    <h3 className="mt-1 text-xl font-semibold text-slate-900">{guestReservation.guestName}</h3>
                    <p className="mt-2 text-slate-600">{guestReservation.email}</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl border border-slate-200 bg-white p-5">
                      <p className="text-sm text-slate-500">Room</p>
                      <p className="mt-2 text-xl font-semibold text-slate-900">{guestReservation.room}</p>
                      <p className="text-sm text-slate-500">{guestReservation.type}</p>
                    </div>
                    <div className="rounded-3xl border border-slate-200 bg-white p-5">
                      <p className="text-sm text-slate-500">Booking dates</p>
                      <p className="mt-2 text-xl font-semibold text-slate-900">{guestReservation.checkIn} – {guestReservation.checkOut}</p>
                      <p className="text-sm text-slate-500">{guestReservation.guests} guests</p>
                    </div>
                  </div>
                  <div className="rounded-3xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-slate-500">Status</p>
                        <p className="mt-2 text-xl font-semibold text-slate-900">{guestReservation.status}</p>
                      </div>
                      <p className="text-3xl font-semibold text-slate-900">฿{guestReservation.price.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="rounded-3xl border border-amber-100 bg-amber-50 p-5 text-sm text-amber-800">
                    {guestReservation.notes}
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <>
              <Card className="border-slate-200 bg-white shadow-sm">
                <CardHeader>
                  <CardTitle>Availability Search</CardTitle>
                  <CardDescription>เช็ครายละเอียดห้องว่างตามวันที่และประเภทห้อง.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="check-in">Check-in</Label>
                      <Input
                        id="check-in"
                        type="date"
                        value={search.checkIn}
                        onChange={(event) => setSearch({ ...search, checkIn: event.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="check-out">Check-out</Label>
                      <Input
                        id="check-out"
                        type="date"
                        value={search.checkOut}
                        onChange={(event) => setSearch({ ...search, checkOut: event.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="guests">Guests</Label>
                      <Input
                        id="guests"
                        type="number"
                        min={1}
                        value={search.guests}
                        onChange={(event) => setSearch({ ...search, guests: Number(event.target.value) })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="room-type">Room Type</Label>
                      <select
                        id="room-type"
                        className="mt-2 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                        value={search.roomType}
                        onChange={(event) => setSearch({ ...search, roomType: event.target.value })}
                      >
                        <option>All</option>
                        {roomTypes.map((type) => (
                          <option key={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <Button className="w-full sm:w-auto">
                      <Search className="mr-2 h-4 w-4" />
                      ค้นหาห้องว่าง
                    </Button>
                    <p className="text-sm text-slate-500">
                      แสดงผลตามประเภทห้องและวันที่เลือกไว้ เซียน UX ที่ใช้ง่าย.
                    </p>
                  </div>

                  <div className="mt-8 space-y-4">
                    {available.map((room) => (
                      <div
                        key={room.room}
                        className={`rounded-3xl border p-4 transition ${
                          selectedRoom === room.room ? "border-sky-500 bg-sky-50" : "border-slate-200 bg-white"
                        }`}
                      >
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="text-sm text-slate-500">{room.type}</p>
                            <h3 className="text-lg font-semibold">{room.room}</h3>
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="text-xl font-semibold text-slate-900">฿{room.price.toLocaleString()}</p>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                              {room.status}
                            </span>
                          </div>
                        </div>
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <Button
                            variant={selectedRoom === room.room ? "secondary" : "default"}
                            size="sm"
                            onClick={() => setSelectedRoom(room.room)}
                          >
                            {selectedRoom === room.room ? "Selected" : "Select"}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-200 bg-white shadow-sm">
                <CardHeader>
                  <CardTitle>Booking form</CardTitle>
                  <CardDescription>กรอกข้อมูลแขกเพื่อสร้างการจองใหม่.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="first-name">First Name</Label>
                        <Input
                          id="first-name"
                          value={guest.firstName}
                          onChange={(event) => setGuest({ ...guest, firstName: event.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="last-name">Last Name</Label>
                        <Input
                          id="last-name"
                          value={guest.lastName}
                          onChange={(event) => setGuest({ ...guest, lastName: event.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={guest.email}
                          onChange={(event) => setGuest({ ...guest, email: event.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={guest.phone}
                          onChange={(event) => setGuest({ ...guest, phone: event.target.value })}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="selected-room">Selected Room</Label>
                      <Input id="selected-room" value={selectedRoom} disabled />
                    </div>
                    <div>
                      <Label htmlFor="requests">Special Requests</Label>
                      <textarea
                        id="requests"
                        value={guest.requests}
                        onChange={(event) => setGuest({ ...guest, requests: event.target.value })}
                        className="mt-2 min-h-[120px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                      />
                    </div>
                    <Button size="lg" className="w-full">
                      <UserPlus className="mr-2 h-4 w-4" />
                      Create Reservation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

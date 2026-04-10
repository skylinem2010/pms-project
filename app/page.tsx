"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BarChart3, CalendarDays, ClipboardList, ShieldCheck, Sparkles, Users } from "lucide-react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const sections = [
  {
    title: "Reservation Engine",
    description: "Direct booking, calendar view, seasonal rates, group bookings and waitlist.",
    href: "/booking",
    icon: CalendarDays,
  },
  {
    title: "Front Desk Operations",
    description: "Check-in/out, guest CRM, room moves, folios and key card workflows.",
    href: "/guests",
    icon: Users,
  },
  {
    title: "Housekeeping & Maintenance",
    description: "Room status tracking, maid assignments, lost & found, maintenance requests.",
    href: "/housekeeping",
    icon: Sparkles,
  },
  {
    title: "Revenue & Distribution",
    description: "Channel manager integration, dynamic pricing and add-on services.",
    href: "/billing",
    icon: BarChart3,
  },
  {
    title: "User Management",
    description: "Role-based access control, user provisioning and admin settings.",
    href: "/users",
    icon: ShieldCheck,
  },
  {
    title: "Reporting & Security",
    description: "Occupancy reports, revenue analytics, user roles, and audit logs.",
    href: "/calendar",
    icon: ClipboardList,
  },
];

export default function HomePage() {
  const router = useRouter();
  const { data: session } = useSession();
  const role = session?.user?.role;

  useEffect(() => {
    if (role === "Guest") {
      router.replace("/booking");
    }
  }, [role, router]);

  const filteredSections = sections.filter(section => {
    const href = section.href.slice(1);
    if (!role || role === "Admin") return true;
    if (role === "Front Desk") return ["booking", "guests", "calendar"].includes(href);
    if (role === "Housekeeping") return ["housekeeping"].includes(href);
    if (role === "Accounting") return ["billing", "calendar"].includes(href);
    if (role === "Guest") return ["booking"].includes(href);
    return false;
  });
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-xl shadow-slate-200/50">
          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-sky-600">Home</p>
              <h1 className="mt-4 text-5xl font-semibold tracking-tight text-slate-900">ประวัติและข้อมูลของโรงแรม</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                ยินดีต้อนรับสู่ Skyline-M Hotel ที่นี่เราให้บริการที่พักระดับพรีเมียมในใจกลางกรุงเทพฯ ด้วยบรรยากาศเป็นมิตรและมุ่งเน้นประสบการณ์แขกที่ดีที่สุด.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          <Card className="border-slate-200 bg-white shadow-sm p-8">
            <h2 className="text-xl font-semibold text-slate-900">เรื่องราวของเรา</h2>
            <p className="mt-4 text-slate-600">
              Skyline-M Hotel ก่อตั้งขึ้นเพื่อเป็นโรงแรมบูติกทันสมัยที่พร้อมมอบบริการแบบอบอุ่นและสะดวกสบายให้กับนักเดินทางทุกรูปแบบ.
            </p>
            <p className="mt-4 text-slate-600">
              เราเน้นการดูแลแขกอย่างใส่ใจ ตั้งแต่ห้องพักที่ออกแบบมาอย่างดี การบริการด้านอาหาร และระบบจัดการโรงแรมที่ช่วยให้การทำงานลื่นไหล.
            </p>
          </Card>
          <Card className="border-slate-200 bg-white shadow-sm p-8">
            <h2 className="text-xl font-semibold text-slate-900">สถานที่ตั้ง</h2>
            <p className="mt-4 text-slate-600">
              ตั้งอยู่ใจกลางกรุงเทพฯ ใกล้สถานที่ท่องเที่ยวสำคัญและการเดินทางที่สะดวกสบาย ทำให้แขกสามารถเดินทางได้อย่างง่ายดาย.
            </p>
            <p className="mt-4 text-slate-600">
              โรงแรมของเรามีทั้งห้องพักแบบดีลักซ์ ห้องสวีท และบริการเสริมที่ตอบโจทย์ทั้งคนทำงานและครอบครัว.
            </p>
          </Card>
          <Card className="border-slate-200 bg-white shadow-sm p-8">
            <h2 className="text-xl font-semibold text-slate-900">เป้าหมายของเรา</h2>
            <p className="mt-4 text-slate-600">
              มุ่งมั่นสร้างประสบการณ์โรงแรมที่ยอดเยี่ยมทั้งสำหรับแขกและทีมงาน โดยใช้ระบบจัดการโรงแรมที่ทันสมัยและเข้าใจง่าย.
            </p>
            <p className="mt-4 text-slate-600">
              คุณสามารถแก้ไขเนื้อหาหน้านี้ได้ตามต้องการ เพื่อเพิ่มรูปภาพหรือรายละเอียดเพิ่มเติมในอนาคต.
            </p>
          </Card>
        </section>
      </div>
    </main>
  );
}

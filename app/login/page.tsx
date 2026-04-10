"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn } from "next-auth/react";
import { Lock, Mail, ShieldCheck, Sparkles, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [feedback, setFeedback] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (session?.user?.role) {
      const targetRoute =
        session.user.role === "Admin"
          ? "/users"
          : session.user.role === "Front Desk"
          ? "/booking"
          : session.user.role === "Housekeeping"
          ? "/housekeeping"
          : session.user.role === "Accounting"
          ? "/billing"
          : session.user.role === "Guest"
          ? "/booking"
          : "/";

      router.replace(targetRoute);
    }
  }, [router, session]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");
    setIsLoading(true);

    const result = await signIn("credentials", {
      redirect: false,
      email: form.email,
      password: form.password,
    });

    setIsLoading(false);

    if (result?.ok) {
      setFeedback("เข้าสู่ระบบสำเร็จ กำลังไปยังหน้าที่เหมาะสม...");
      router.refresh();
    } else {
      setFeedback(result?.error ?? "อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <section className="order-2 flex flex-col justify-center rounded-[2rem] border border-slate-200 bg-white p-10 shadow-xl shadow-slate-200/70 lg:order-1">
          <div className="mb-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-100 text-sky-700">
              <Sparkles className="h-7 w-7" />
            </div>
            <h1 className="mt-6 text-4xl font-semibold text-slate-900">Skyline-M PMS LAB</h1>
            <p className="mt-4 max-w-xl text-slate-600">
              เข้าสู่ระบบบริหารจัดการโรงแรมในสไตล์โมเดิร์น พร้อมระบบสิทธิ์ผู้ใช้และแดชบอร์ดจัดการที่สวยงาม.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email">Email</Label>
              <div className="relative mt-2">
                <Input
                  id="email"
                  type="email"
                  placeholder="you@skyline-m.com"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                />
                <Mail className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative mt-2">
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(event) => setForm({ ...form, password: event.target.value })}
                />
                <Lock className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 text-sm text-slate-600 sm:flex-row sm:items-center">
              <label className="inline-flex items-center gap-2 text-slate-700">
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={(event) => setForm({ ...form, remember: event.target.checked })}
                  className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                />
                Remember me
              </label>
              <button type="button" className="text-sky-600 hover:text-sky-700">
                Forgot password?
              </button>
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign in to Skyline-M PMS"}
            </Button>
            {feedback ? (
              <p className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                {feedback}
              </p>
            ) : null}
          </form>

          <div className="mt-10 rounded-3xl bg-slate-50 p-6 text-slate-600">
            <p className="font-medium text-slate-900">Admin access</p>
            <p className="mt-2 text-sm leading-6">
              กรอกข้อมูลผู้ดูแลระบบเพื่อเข้าสู่หน้าจอจัดการ user, reservation, housekeeping และ billing.
            </p>
            <p className="mt-3 text-sm text-slate-500">
              ตัวอย่าง credentials สำหรับทดสอบ: admin@skyline-m.lab / admin1234
            </p>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-600 via-cyan-500 to-indigo-600 p-10 text-white shadow-xl shadow-slate-300/30 lg:order-2">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.2),_transparent_34%)]" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 rounded-full bg-white/10 p-3 text-sm text-slate-100">
                <ShieldCheck className="h-5 w-5" />
                Secure access for Skyline-M PMS LAB
              </div>
              <h2 className="mt-10 text-5xl font-semibold tracking-tight">ระบบบริหารจัดการโรงแรม</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-100/90">
                ให้ผู้ใช้งานทั่วไปและ admin ทำงานบนแพลตฟอร์มเดียว พร้อม UI เรียบหรู ใช้งานง่าย และรองรับการขยายระบบในอนาคต.
              </p>
            </div>
            <div className="grid gap-4 rounded-[1.75rem] bg-white/10 p-6 text-slate-100 shadow-xl shadow-slate-950/10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white/15">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold">Modern UX</p>
                  <p className="text-sm text-slate-200">ดีไซน์สว่าง สดใส และโฟกัสงานสำคัญ</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white/15">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold">Role-based access</p>
                  <p className="text-sm text-slate-200">กำหนดสิทธิ์เฉพาะ admin และ user ทั่วไป</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white/15">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold">Secure login</p>
                  <p className="text-sm text-slate-200">รองรับการเข้าสู่ระบบอย่างปลอดภัยสำหรับทีมงานโรงแรม</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

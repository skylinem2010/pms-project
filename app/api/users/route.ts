import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const users = await prisma.user.findMany({
    include: {
      userRoles: {
        include: {
          role: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  }) as Array<{
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    status: string;
    createdAt: Date;
    userRoles: Array<{ role: { name: string } | null }>;
  }>;

  const safeUsers = users.map((user) => ({
    id: user.id,
    email: user.email,
    name: `${user.firstName} ${user.lastName}`,
    role: user.userRoles?.[0]?.role?.name ?? "Guest",
    status: user.status,
    createdAt: user.createdAt,
  }));

  return NextResponse.json(safeUsers);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password, role } = body;

    if (!name || !email || !password || !role) {
      return NextResponse.json({ error: "ชื่อ อีเมล รหัสผ่าน และ role จำเป็นต้องระบุ" }, { status: 400 });
    }

    const [firstName, ...rest] = name.trim().split(" ");
    const lastName = rest.join(" ");
    const company = await prisma.company.upsert({
      where: { email: "admin@skyline-m.lab" },
      update: {},
      create: {
        name: "Skyline-M Hotel",
        email: "admin@skyline-m.lab",
        phone: "0000000000",
        address: "123 Skyline St.",
        city: "Bangkok",
        country: "Thailand",
      },
    });

    const roleRecord = await prisma.role.upsert({
      where: { name: role },
      update: {},
      create: {
        name: role,
        description: `${role} role`,
      },
    });

    const hashedPassword = await hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
        companyId: company.id,
        userRoles: {
          create: {
            roleId: roleRecord.id,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: `${user.firstName} ${user.lastName}`,
        role: roleRecord.name,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "ไม่สามารถสร้างผู้ใช้งานได้" }, { status: 500 });
  }
}

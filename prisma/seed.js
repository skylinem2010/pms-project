const { PrismaClient } = require("@prisma/client");
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
const { hash } = require("bcryptjs");

const databaseUrl = process.env.DATABASE_URL ?? "file:./dev.db";
const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: databaseUrl }),
});

async function main() {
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

  const roles = ["Admin", "Front Desk", "Housekeeping", "Accounting", "Guest"];
  const roleRecords = {};

  for (const name of roles) {
    roleRecords[name] = await prisma.role.upsert({
      where: { name },
      update: {},
      create: {
        name,
        description: `${name} role`,
      },
    });
  }

  const permissionsData = [
    { name: "dashboard:read", module: "dashboard", action: "read" },
    { name: "booking:read", module: "booking", action: "read" },
    { name: "booking:write", module: "booking", action: "write" },
    { name: "guests:read", module: "guests", action: "read" },
    { name: "guests:write", module: "guests", action: "write" },
    { name: "calendar:read", module: "calendar", action: "read" },
    { name: "housekeeping:read", module: "housekeeping", action: "read" },
    { name: "housekeeping:write", module: "housekeeping", action: "write" },
    { name: "billing:read", module: "billing", action: "read" },
    { name: "billing:write", module: "billing", action: "write" },
    { name: "users:read", module: "users", action: "read" },
    { name: "users:write", module: "users", action: "write" },
    { name: "reports:read", module: "reports", action: "read" },
    { name: "rooms:read", module: "rooms", action: "read" },
    { name: "reservations:read", module: "reservations", action: "read" },
    { name: "reservations:write", module: "reservations", action: "write" },
    { name: "folios:read", module: "folios", action: "read" },
    { name: "folios:write", module: "folios", action: "write" },
    { name: "status:read", module: "status", action: "read" },
  ];

  const permissions = {};
  for (const perm of permissionsData) {
    permissions[`${perm.module}:${perm.action}`] = await prisma.permission.upsert({
      where: { module_action: { module: perm.module, action: perm.action } },
      update: {},
      create: perm,
    });
  }

  // Assign permissions to roles
  const rolePermissionsMap = {
    Admin: Object.keys(permissions),
    "Front Desk": ["dashboard:read", "booking:read", "booking:write", "guests:read", "guests:write", "calendar:read", "rooms:read", "reservations:read", "reservations:write", "folios:read", "folios:write", "status:read"],
    Housekeeping: ["dashboard:read", "housekeeping:read", "housekeeping:write", "rooms:read"],
    Accounting: ["dashboard:read", "billing:read", "billing:write", "reports:read", "folios:read", "calendar:read"],
    Guest: ["dashboard:read", "booking:read", "booking:write"],
  };

  for (const [roleName, permKeys] of Object.entries(rolePermissionsMap)) {
    const role = roleRecords[roleName];
    for (const permKey of permKeys) {
      const perm = permissions[permKey];
      if (perm) {
        await prisma.rolePermission.upsert({
          where: { roleId_permissionId: { roleId: role.id, permissionId: perm.id } },
          update: {},
          create: {
            roleId: role.id,
            permissionId: perm.id,
          },
        });
      }
    }
  }

  const password = await hash("admin1234", 10);
  const existingAdmin = await prisma.user.findUnique({ where: { email: "admin@skyline-m.lab" } });

  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        email: "admin@skyline-m.lab",
        password,
        firstName: "Skyline",
        lastName: "Admin",
        companyId: company.id,
        userRoles: {
          create: {
            roleId: roleRecords.Admin.id,
          },
        },
      },
    });
    console.log("Created default admin user: admin@skyline-m.lab / admin1234");
  } else {
    console.log("Default admin user already exists.");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

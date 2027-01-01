import type { PrismaClient } from "../../src/generated/prisma/client.js";

export const seedAdminUser = async (prisma: PrismaClient) => {
  const email = "suujalvag@gmail.com";

  const adminRole = await prisma.role.findUniqueOrThrow({
    where: { name: "ADMIN" },
  });

  await prisma.user.upsert({
    where: { email },
    update: {
      role: adminRole.id,
    },
    create: {
      email,
      name: "Sujal Vaghela",
      role: adminRole.id,
    },
  });

  console.log(`Admin account seeded: ${email}`);
};
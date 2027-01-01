import { prisma } from "../../src/lib/prisma.js";
import { seedRoles } from "./role.seeder.js";
import { seedAdminPolicies } from "./admin-policy.seeder.js";
import { seedAdminUser } from "./admin-user.seeder.js";

const main = async () => {
  console.log("Starting database seeding...");

  await seedRoles(prisma);
  await seedAdminPolicies(prisma);
  await seedAdminUser(prisma);

  console.log("Database seeding completed.");
};

main()
  .catch((error) => {
    console.error("Database seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
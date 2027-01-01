import type { PrismaClient } from "../../src/generated/prisma/client.js";

export const seedRoles = async (prisma: PrismaClient) => {
    const roles = ["ADMIN", "MANAGER", "USER"];

    for (const name of roles) {
        await prisma.role.upsert({
            where: { name },
            update: {},
            create: { name },
        });
    }

    console.log("Roles seeded.");
};
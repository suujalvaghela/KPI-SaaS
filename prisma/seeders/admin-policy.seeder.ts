import type { PrismaClient } from "../../src/generated/prisma/client.js";

export const seedAdminPolicies = async (prisma: PrismaClient) => {
    const adminRole = await prisma.role.upsert({
        where: { name: "ADMIN" },
        update: {},
        create: { name: "ADMIN" },
    });

    const resources = [
        "users",
        "workspaces",
        "memberships",
        "metrics",
        "datapoints",
        "thresholds",
        "notifications",
        "policies",
        "payments",
    ];

    const actions = ["create", "read", "update", "delete"];

    const result = await prisma.policy.createMany({
        data: resources.flatMap((resource) =>
            actions.map((action) => ({
                role: adminRole.id,
                resource,
                action,
            })),
        ),
        skipDuplicates: true,
    });

    console.log(`Admin policies seeded: ${result.count} added.`);
};
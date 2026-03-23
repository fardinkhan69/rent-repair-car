import "dotenv/config";

import { eq } from "drizzle-orm";

import { getDb, getPool, userRoles, users, authUsers } from "../../db";

const ADMIN_EMAIL = "fardinofficial69@gmail.com";

async function main() {
  const db = getDb();

  // First check if the user exists in the platform users table
  let [platformUser] = await db
    .select({ id: users.id, name: users.name, email: users.email })
    .from(users)
    .where(eq(users.email, ADMIN_EMAIL))
    .limit(1);

  if (!platformUser) {
    // Check the auth user table (Better Auth's table)
    const [authUser] = await db
      .select({ id: authUsers.id, name: authUsers.name, email: authUsers.email, image: authUsers.image })
      .from(authUsers)
      .where(eq(authUsers.email, ADMIN_EMAIL))
      .limit(1);

    if (!authUser) {
      console.error(`User with email "${ADMIN_EMAIL}" not found in any table.`);
      console.log("Make sure this user has signed up first.");
      process.exitCode = 1;
      return;
    }

    // Create the platform user from auth data
    const [created] = await db
      .insert(users)
      .values({
        name: authUser.name,
        email: authUser.email,
        imageUrl: authUser.image ?? null,
      })
      .returning({ id: users.id, name: users.name, email: users.email });

    platformUser = created;
    console.log(`Created platform user: ${platformUser.name} (${platformUser.email}) [${platformUser.id}]`);
  } else {
    console.log(`Found platform user: ${platformUser.name} (${platformUser.email}) [${platformUser.id}]`);
  }

  // Check if already has ADMIN role
  const existing = await db
    .select({ role: userRoles.role })
    .from(userRoles)
    .where(eq(userRoles.userId, platformUser.id));

  const hasAdmin = existing.some((r) => r.role === "ADMIN");

  if (hasAdmin) {
    console.log("User already has the ADMIN role. No changes needed.");
    return;
  }

  // Assign ADMIN role
  await db.insert(userRoles).values({
    userId: platformUser.id,
    role: "ADMIN",
  });

  console.log(`ADMIN role assigned to ${platformUser.email}.`);
}

main()
  .catch((error) => {
    console.error("Failed to seed admin role.", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await getPool().end();
  });

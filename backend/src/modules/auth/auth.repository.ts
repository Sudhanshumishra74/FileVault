import { eq } from "drizzle-orm";
import { db } from "../../common/db/index.js";
import { users } from "../../common/db/schema/user.schema.js";

const findByEmail = async (email: string) => {
  const result = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  return result[0];
};

const findById = async (id: string) => {
  const result = await db
    .select()
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  return result[0];
};

const findByProviderId = async (providerId: string) => {
  const result = await db
    .select()
    .from(users)
    .where(eq(users.providerId, providerId))
    .limit(1);

  return result[0];
};

const createUser = async (user: {
  name: string;
  email: string;
  password: string | null;
  provider?: string;
  providerId?: string | null;
  avatar?: string | null;
  emailVerified?: boolean;
}) => {
  const result = await db
    .insert(users)
    .values(user)
    .returning();

  if (!result[0]) {
    throw new Error("Failed to create user");
  }

  return result[0];
};

export {
  findByEmail,
  findById,
  findByProviderId,
  createUser,
};
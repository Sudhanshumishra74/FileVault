import { pgTable, uuid, varchar, boolean, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),

  name: varchar("name", { length: 100 }).notNull(),

  email: varchar("email", { length: 322 }).notNull().unique(),

  password: varchar("password", { length: 255 }),

  provider: varchar("provider", { length: 20 })
    .default("credentials")
    .notNull(),

  providerId: varchar("provider_id", { length: 255 }),

  avatar: varchar("avatar", { length: 500 }),

  emailVerified: boolean("email_verified")
    .default(false)
    .notNull(),


  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export type User = typeof users.$inferSelect;
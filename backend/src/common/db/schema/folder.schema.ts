import { pgTable, uuid, varchar, boolean, timestamp } from "drizzle-orm/pg-core";
import { users } from "./user.schema.js";

export const folders = pgTable("folders", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),

  parentId: uuid("parent_id"),
  ownerId: uuid("owner_id").notNull().references(() => users.id),

  isShared: boolean("is_shared").notNull().default(false),

 createdAt: timestamp("created_at").notNull().defaultNow(),
 updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

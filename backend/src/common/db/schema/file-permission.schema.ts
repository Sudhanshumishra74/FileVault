import {
  pgTable,
  uuid,
  varchar,
  timestamp,
} from "drizzle-orm/pg-core";

import { files } from "./file.schema.js";
import { users } from "./user.schema.js";

export const filePermissions = pgTable("file_permissions", {
  id: uuid("id")
    .primaryKey()
    .defaultRandom(),

  fileId: uuid("file_id")
    .notNull()
    .references(() => files.id),

  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),

  permission: varchar("permission", {
    length: 20,
  })
    .notNull()
    .default("view"),

  createdAt: timestamp("created_at")
    .notNull()
    .defaultNow(),
});
import {
  pgTable,
  uuid,
  varchar,
  boolean,
  timestamp,
  integer,
} from "drizzle-orm/pg-core";

import { users } from "./user.schema.js";
import { folders } from "./folder.schema.js";

export const files = pgTable("files", {
  id: uuid("id").primaryKey().defaultRandom(),

  name: varchar("name", { length: 255 }).notNull(),

  size: integer("size").notNull(),

  mimeType: varchar("mime_type", { length: 100 }).notNull(),

  storageKey: varchar("storage_key", { length: 500 }).notNull(),

  ownerId: uuid("owner_id")
    .notNull()
    .references(() => users.id),

  folderId: uuid("folder_id")
    .references(() => folders.id),

  isShared: boolean("is_shared")
    .notNull()
    .default(false),

  createdAt: timestamp("created_at")
    .notNull()
    .defaultNow(),

  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow(),
});
import {
  int,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

export const propertiesTable = mysqlTable("properties", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 191 }).notNull(),
  location: varchar("location", { length: 191 }).notNull(),
  category: varchar("category", { length: 64 }).notNull(),
  status: varchar("status", { length: 32 }).notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url"),
  units: int("units").notNull().default(0),
  floors: int("floors").notNull().default(0),
  price: varchar("price", { length: 128 }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export type Property = typeof propertiesTable.$inferSelect;
export type NewProperty = typeof propertiesTable.$inferInsert;
import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const favourites = sqliteTable("favourites", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  creator: text("creator"),
  imageUrl: text("image_url"),
  culture: text("culture"),
  technique: text("technique"),
  creationDate: text("creation_date"),
  department: text("department"),
  type: text("type"),
  measurements: text("measurements"),
  creditline: text("creditline"),
  accessionNumber: text("accession_number"),
  savedAt: integer("saved_at").notNull()
});

export const appSettings = sqliteTable("app_settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull()
});
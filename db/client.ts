import * as SQLite from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as schema from "./schema";

export const sqlite = SQLite.openDatabaseSync("pocket-gallery.db");
export const db = drizzle(sqlite, { schema });

export async function initializeSchema() {
  await sqlite.execAsync(`
    CREATE TABLE IF NOT EXISTS favourites (
      id INTEGER PRIMARY KEY NOT NULL, title TEXT NOT NULL, creator TEXT, image_url TEXT,
      culture TEXT, technique TEXT, creation_date TEXT, department TEXT, type TEXT,
      measurements TEXT, creditline TEXT, accession_number TEXT, saved_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL
    );
  `);
}
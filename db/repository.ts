import { eq, desc } from "drizzle-orm";
import { db, initializeSchema } from "./client";
import { appSettings, favourites } from "./schema";
import { Artwork } from "../api/museum";

export async function initDatabase() { await initializeSchema(); }

export async function getFavourites(): Promise<Artwork[]> {
  const rows = await db.select().from(favourites).orderBy(desc(favourites.savedAt));
  return rows.map((r) => ({
    id: r.id, title: r.title, creator: r.creator, imageUrl: r.imageUrl,
    culture: r.culture, technique: r.technique, creationDate: r.creationDate,
    department: r.department, type: r.type, measurements: r.measurements,
    creditline: r.creditline, accessionNumber: r.accessionNumber
  }));
}

export async function isFavourite(id: number) {
  const rows = await db.select({ id: favourites.id }).from(favourites).where(eq(favourites.id, id)).limit(1);
  return rows.length > 0;
}

export async function toggleFavourite(a: Artwork) {
  if (await isFavourite(a.id)) {
    await db.delete(favourites).where(eq(favourites.id, a.id));
    return false;
  }
  await db.insert(favourites).values({
    id: a.id, title: a.title, creator: a.creator, imageUrl: a.imageUrl,
    culture: a.culture ?? null, technique: a.technique ?? null,
    creationDate: a.creationDate ?? null, department: a.department ?? null,
    type: a.type ?? null, measurements: a.measurements ?? null,
    creditline: a.creditline ?? null, accessionNumber: a.accessionNumber ?? null,
    savedAt: Date.now()
  });
  return true;
}

export async function getSettings() {
  const rows = await db.select().from(appSettings);
  const values = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  return { highContrast: values.highContrast === "true", dataSaver: values.dataSaver === "true" };
}

export async function saveSetting(key: "highContrast" | "dataSaver", value: boolean) {
  await db.insert(appSettings).values({ key, value: String(value) })
    .onConflictDoUpdate({ target: appSettings.key, set: { value: String(value) } });
}
export async function getLastSearch(): Promise<string> {
  const rows = await db.select().from(appSettings).where(eq(appSettings.key, "lastSearch")).limit(1);
  return rows[0]?.value || "cat";
}

export async function saveLastSearch(value: string) {
  await db.insert(appSettings).values({ key: "lastSearch", value })
    .onConflictDoUpdate({ target: appSettings.key, set: { value } });
}

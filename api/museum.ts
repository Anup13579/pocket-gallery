const BASE_URL = "https://openaccess-api.clevelandart.org/api/artworks/";

type ApiArtwork = {
  id: number;
  title?: string;
  creators?: { description?: string }[];
  culture?: string;
  technique?: string;
  creation_date?: string;
  department?: string;
  type?: string;
  measurements?: string;
  creditline?: string;
  accession_number?: string;
  images?: { web?: { url?: string } } | null;
};
type SearchResponse = { info: { total: number }; data: ApiArtwork[] };

export type Artwork = {
  id: number;
  title: string;
  creator: string | null;
  imageUrl: string | null;
  culture?: string | null;
  technique?: string | null;
  creationDate?: string | null;
  department?: string | null;
  type?: string | null;
  measurements?: string | null;
  creditline?: string | null;
  accessionNumber?: string | null;
};

function mapArtwork(a: ApiArtwork): Artwork {
  return {
    id: a.id, title: a.title || "Untitled",
    creator: a.creators?.[0]?.description ?? null,
    imageUrl: a.images?.web?.url ?? null,
    culture: a.culture ?? null, technique: a.technique ?? null,
    creationDate: a.creation_date ?? null, department: a.department ?? null,
    type: a.type ?? null, measurements: a.measurements ?? null,
    creditline: a.creditline ?? null, accessionNumber: a.accession_number ?? null
  };
}

export async function searchArtworks(query: string, skip = 0, limit = 20, signal?: AbortSignal) {
  const params = new URLSearchParams({
    q: query.trim(), has_image: "1", cc0: "1",
    skip: String(skip), limit: String(limit),
    fields: "id,title,creators,images,culture,technique,creation_date,department,type,measurements,creditline,accession_number"
  });
  const response = await fetch(`${BASE_URL}?${params}`, { signal });
  if (!response.ok) throw new Error("The museum service could not be reached. Please try again.");
  const json: SearchResponse = await response.json();
  return { total: json.info?.total ?? 0, items: (json.data ?? []).map(mapArtwork) };
}

export async function getArtwork(id: number, signal?: AbortSignal): Promise<Artwork> {
  const params = new URLSearchParams({
    id: String(id),
    fields: "id,title,creators,images,culture,technique,creation_date,department,type,measurements,creditline,accession_number"
  });
  const response = await fetch(`${BASE_URL}?${params}`, { signal });
  if (!response.ok) throw new Error("Could not load this artwork.");
  const json = await response.json();
  if (!json.data?.[0]) throw new Error("Artwork details were not found.");
  return mapArtwork(json.data[0]);
}
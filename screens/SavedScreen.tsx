import React, { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Text, View, StyleSheet } from "react-native";
import { Artwork } from "../api/museum";
import { ArtworkCard } from "../components/ArtworkCard";
import { getFavourites } from "../db/repository";
import { useAppSettings } from "../hooks/SettingsContext";

export function SavedScreen({ onSelect }: { onSelect: (a: Artwork) => void }) {
  const { theme } = useAppSettings();
  const [items, setItems] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const refresh = useCallback(async () => {
    setLoading(true); setError("");
    try { setItems(await getFavourites()); } catch { setError("Saved artworks could not be opened."); }
    finally { setLoading(false); }
  }, []);
  // Refresh whenever the user opens this tab; App also remounts this view on tab change.
  React.useEffect(() => { refresh(); }, [refresh]);
  if (loading) return <View style={styles.center}><ActivityIndicator /><Text style={{ color: theme.text }}>Loading saved artworks…</Text></View>;
  if (error) return <View style={styles.center}><Text style={{ color: theme.text }}>{error}</Text></View>;
  if (!items.length) return <View style={styles.center}><Text style={{ color: theme.text, fontSize: 18, fontWeight: "700" }}>No saved artworks yet</Text><Text style={{ color: theme.muted }}>Save an artwork to find it here, even offline.</Text></View>;
  return <FlatList data={items} keyExtractor={(item) => String(item.id)} renderItem={({ item }) => <ArtworkCard artwork={item} onPress={() => onSelect(item)} />} contentContainerStyle={{ padding: 16 }} />;
}
const styles = StyleSheet.create({ center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 12 } });
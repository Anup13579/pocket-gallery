import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import { Artwork } from "../api/museum";
import { ArtworkCard } from "../components/ArtworkCard";
import { useArtworkSearch } from "../hooks/useArtworkSearch";
import { useAppSettings } from "../hooks/SettingsContext";
import { getLastSearch, saveLastSearch } from "../db/repository";

export function SearchScreen({ onSelect }: { onSelect: (a: Artwork) => void }) {
  const { theme } = useAppSettings();
  const search = useArtworkSearch();
  const [draft, setDraft] = useState("cat");

  useEffect(() => {
    let active = true;
    getLastSearch().then((last) => {
      if (active) { setDraft(last); search.runSearch(last); }
    }).catch(() => { if (active) search.runSearch("cat"); });
    return () => { active = false; };
  }, []);
  const submit = () => {
    const q = draft.trim();
    if (q) { search.runSearch(q); saveLastSearch(q).catch(() => {}); }
  };
  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <TextInput value={draft} onChangeText={setDraft} onSubmitEditing={submit} returnKeyType="search" placeholder="Search art, artist, or subject" placeholderTextColor={theme.muted} accessibilityLabel="Search artworks" style={[styles.input, { color: theme.text, backgroundColor: theme.surface, borderColor: theme.border }]} />
        <TouchableOpacity accessibilityRole="button" accessibilityLabel="Search artworks" onPress={submit} style={[styles.searchButton, { backgroundColor: theme.accent }]}><Text style={styles.buttonText}>Search</Text></TouchableOpacity>
      </View>
      <Text style={{ color: theme.muted, marginBottom: 10 }}>{search.total ? `${search.total.toLocaleString()} matching artworks` : "Search the open-access collection"}</Text>
      {search.loading && <View style={styles.state}><ActivityIndicator size="large" /><Text style={{ color: theme.text }}>Searching the collection…</Text></View>}
      {!!search.error && <View style={styles.state}><Text accessibilityRole="alert" style={{ color: theme.text }}>{search.error}</Text><TouchableOpacity onPress={submit}><Text style={{ color: theme.accent, fontWeight: "700" }}>Try again</Text></TouchableOpacity></View>}
      {!search.loading && !search.error && search.items.length === 0 && <View style={styles.state}><Text style={{ color: theme.text }}>No artworks found. Try another keyword.</Text></View>}
      <FlatList data={search.items} keyExtractor={(item) => String(item.id)} renderItem={({ item }) => <ArtworkCard artwork={item} onPress={() => onSelect(item)} />} contentContainerStyle={{ paddingBottom: 20 }} onEndReachedThreshold={0.4} onEndReached={() => { if (!search.loading && !search.loadingMore && search.items.length > 0) search.loadMore(); }} ListFooterComponent={search.loadingMore ? <ActivityIndicator /> : search.items.length > 0 && search.items.length < search.total ? <TouchableOpacity accessibilityRole="button" onPress={search.loadMore} style={[styles.more, { borderColor: theme.accent }]}><Text style={{ color: theme.accent, fontWeight: "700" }}>Load more artworks</Text></TouchableOpacity> : null} />
      <Text style={[styles.source, { color: theme.muted }]}>Source: Cleveland Museum of Art Open Access API</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16 },
  searchRow: { flexDirection: "row", gap: 8, marginVertical: 12 },
  input: { flex: 1, minHeight: 52, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
  searchButton: { minHeight: 52, paddingHorizontal: 16, justifyContent: "center", borderRadius: 12 },
  buttonText: { color: "#FFFFFF", fontWeight: "800", fontSize: 16 },
  state: { alignItems: "center", gap: 12, padding: 24 },
  more: { padding: 16, borderWidth: 1, borderRadius: 12, alignItems: "center", marginVertical: 12 },
  source: { fontSize: 12, paddingVertical: 8, textAlign: "center" }
});
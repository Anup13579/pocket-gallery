import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { Artwork, getArtwork } from "../api/museum";
import { isFavourite, toggleFavourite } from "../db/repository";
import { useAppSettings } from "../hooks/SettingsContext";

export function ArtworkDetailScreen({ artwork, onBack }: { artwork: Artwork; onBack: () => void }) {
  const { theme } = useAppSettings();
  const [detail, setDetail] = useState(artwork);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  useEffect(() => {
    let active = true;
    (async () => {
      try { const full = await getArtwork(artwork.id); if (active) setDetail(full); }
      catch { if (active) setMessage("Showing available search information. More details could not be loaded."); }
      finally { if (active) setLoading(false); }
    })();
    isFavourite(artwork.id).then(setSaved).catch(() => {});
    return () => { active = false; };
  }, [artwork.id]);
  const save = async () => {
    try { const next = await toggleFavourite(detail); setSaved(next); setMessage(next ? "Saved to your collection." : "Removed from saved artworks."); }
    catch { setMessage("Could not update saved artworks. Please try again."); }
  };
  const facts: [string, string | null | undefined][] = [
    ["Artist", detail.creator], ["Date", detail.creationDate], ["Culture", detail.culture],
    ["Department", detail.department], ["Type", detail.type], ["Technique", detail.technique],
    ["Measurements", detail.measurements], ["Accession number", detail.accessionNumber], ["Credit line", detail.creditline]
  ];
  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.background }} contentContainerStyle={styles.container}>
      <TouchableOpacity accessibilityRole="button" accessibilityLabel="Go back" onPress={onBack} style={styles.back}><Text style={{ color: theme.accent, fontSize: 17, fontWeight: "700" }}>‹  Back to gallery</Text></TouchableOpacity>
      {detail.imageUrl ? <Image source={{ uri: detail.imageUrl }} accessibilityLabel={`Artwork image: ${detail.title}`} resizeMode="contain" style={styles.hero} /> : <View style={[styles.hero, { backgroundColor: theme.surface }]}><Text style={{ color: theme.muted }}>Image unavailable</Text></View>}
      <Text style={[styles.title, { color: theme.text }]}>{detail.title}</Text>
      <TouchableOpacity accessibilityRole="button" accessibilityLabel={saved ? "Remove from saved artworks" : "Save artwork"} onPress={save} style={[styles.save, { backgroundColor: theme.accent }]}><Text style={styles.saveText}>{saved ? "♥  Saved" : "♡  Save artwork"}</Text></TouchableOpacity>
      {loading && <ActivityIndicator />}
      {facts.filter(([, value]) => !!value).map(([label, value]) => <View key={label} style={[styles.fact, { borderBottomColor: theme.border }]}><Text style={{ color: theme.muted, fontSize: 14 }}>{label}</Text><Text style={{ color: theme.text, fontSize: 17, flexShrink: 1 }}>{value}</Text></View>)}
      {!!message && <Text accessibilityRole="alert" style={{ color: theme.text, paddingVertical: 12 }}>{message}</Text>}
      <Text style={{ color: theme.muted, fontSize: 12, marginTop: 20 }}>Artwork information provided by the Cleveland Museum of Art.</Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { padding: 18, paddingBottom: 40 },
  back: { minHeight: 48, justifyContent: "center" },
  hero: { width: "100%", height: 300, marginVertical: 12, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 26, fontWeight: "800", marginVertical: 12 },
  save: { minHeight: 52, alignItems: "center", justifyContent: "center", borderRadius: 12, marginBottom: 14 },
  saveText: { color: "#FFFFFF", fontSize: 17, fontWeight: "800" },
  fact: { paddingVertical: 12, borderBottomWidth: 1, gap: 5 }
});
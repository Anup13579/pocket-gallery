import React, { useState } from "react";
import { Image, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { Artwork } from "../api/museum";
import { useAppSettings } from "../hooks/SettingsContext";

export function ArtworkCard({ artwork, onPress }: { artwork: Artwork; onPress: () => void }) {
  const { settings, theme } = useAppSettings();
  const [imageRequested, setImageRequested] = useState(false);
  const showImage = !settings.dataSaver || imageRequested;
  return (
    <TouchableOpacity accessibilityRole="button" accessibilityLabel={`Open ${artwork.title}${artwork.creator ? ` by ${artwork.creator}` : ""}`} onPress={onPress} style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      {artwork.imageUrl && showImage ? <Image source={{ uri: artwork.imageUrl }} style={styles.image} accessibilityLabel={`Artwork: ${artwork.title}`} /> :
        <TouchableOpacity accessibilityRole="button" accessibilityLabel={`Load image for ${artwork.title}`} onPress={() => setImageRequested(true)} style={[styles.placeholder, { backgroundColor: theme.background }]}><Text style={{ color: theme.accent, fontWeight: "700" }}>{artwork.imageUrl ? "Tap to load image" : "Image unavailable"}</Text></TouchableOpacity>}
      <View style={styles.info}>
        <Text numberOfLines={2} style={[styles.title, { color: theme.text }]}>{artwork.title}</Text>
        <Text numberOfLines={1} style={{ color: theme.muted, fontSize: 14 }}>{artwork.creator || "Artist unknown"}</Text>
      </View>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: 14, overflow: "hidden", marginBottom: 14 },
  image: { width: "100%", height: 190, backgroundColor: "#E7E1D8" },
  placeholder: { height: 190, alignItems: "center", justifyContent: "center" },
  info: { padding: 14, gap: 5 },
  title: { fontSize: 18, fontWeight: "700" }
});
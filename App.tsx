import React, { useEffect, useState } from "react";
import { ActivityIndicator, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SearchScreen } from "./screens/SearchScreen";
import { SavedScreen } from "./screens/SavedScreen";
import { SettingsScreen } from "./screens/SettingsScreen";
import { ArtworkDetailScreen } from "./screens/ArtworkDetailScreen";
import { Artwork } from "./api/museum";
import { initDatabase, getSettings, saveSetting } from "./db/repository";
import { AppSettings, SettingsContext } from "./hooks/SettingsContext";

type Tab = "search" | "saved" | "settings";

export default function App() {
  const [tab, setTab] = useState<Tab>("search");
  const [selected, setSelected] = useState<Artwork | null>(null);
  const [settings, setSettings] = useState<AppSettings>({ highContrast: false, dataSaver: false });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        await initDatabase();
        setSettings(await getSettings());
      } catch (error) {
        console.warn("Database initialization failed", error);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const updateSetting = async (key: keyof AppSettings, value: boolean) => {
    const next = { ...settings, [key]: value };
    setSettings(next);
    try { await saveSetting(key, value); } catch (error) { console.warn(error); }
  };

  if (!ready) return <SafeAreaView style={styles.center}><ActivityIndicator size="large" /><Text>Preparing your gallery…</Text></SafeAreaView>;

  const theme = settings.highContrast
    ? { background: "#000000", surface: "#111111", text: "#FFFFFF", muted: "#E5E5E5", accent: "#FFDD00", border: "#FFFFFF" }
    : { background: "#F6F3ED", surface: "#FFFFFF", text: "#242321", muted: "#625F59", accent: "#72513D", border: "#DDD7CE" };

  return (
    <SettingsContext.Provider value={{ settings, updateSetting, theme }}>
      <SafeAreaView style={[styles.root, { backgroundColor: theme.background }]}>
        <StatusBar barStyle={settings.highContrast ? "light-content" : "dark-content"} />
        {selected ? (
          <ArtworkDetailScreen artwork={selected} onBack={() => setSelected(null)} />
        ) : (
          <>
            <View style={styles.header}>
              <Text style={[styles.brand, { color: theme.text }]}>Pocket Gallery</Text>
              <Text style={[styles.subtitle, { color: theme.muted }]}>Art from the Cleveland Museum of Art</Text>
            </View>
            <View style={styles.content}>
              {tab === "search" && <SearchScreen onSelect={setSelected} />}
              {tab === "saved" && <SavedScreen onSelect={setSelected} />}
              {tab === "settings" && <SettingsScreen />}
            </View>
            <View style={[styles.nav, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              {(["search", "saved", "settings"] as Tab[]).map((item) => (
                <TouchableOpacity key={item} accessibilityRole="button" accessibilityLabel={`${item} tab`} onPress={() => setTab(item)} style={styles.navButton}>
                  <Text style={{ color: tab === item ? theme.accent : theme.muted, fontWeight: "700", fontSize: 15 }}>{item === "search" ? "⌕ Search" : item === "saved" ? "♡ Saved" : "⚙ Settings"}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}
      </SafeAreaView>
    </SettingsContext.Provider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
  brand: { fontSize: 30, fontWeight: "800" },
  subtitle: { fontSize: 14, marginTop: 3 },
  content: { flex: 1 },
  nav: { flexDirection: "row", borderTopWidth: 1, paddingVertical: 10 },
  navButton: { flex: 1, alignItems: "center", paddingVertical: 8 }
});
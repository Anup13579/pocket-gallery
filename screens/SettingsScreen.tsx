import React from "react";
import { Switch, Text, View, StyleSheet } from "react-native";
import { useAppSettings } from "../hooks/SettingsContext";

export function SettingsScreen() {
  const { settings, updateSetting, theme } = useAppSettings();
  const options = [
    { key: "highContrast" as const, title: "High contrast", description: "Use stronger colours and clearer boundaries for easier reading.", value: settings.highContrast },
    { key: "dataSaver" as const, title: "Data saver", description: "Do not automatically load artwork images in search results. Tap an image placeholder to load it.", value: settings.dataSaver }
  ];
  return (
    <View style={styles.container}>
      <Text style={[styles.heading, { color: theme.text }]}>Accessibility & data</Text>
      {options.map((option) => <View key={option.key} style={[styles.option, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <View style={{ flex: 1, gap: 6 }}><Text style={{ color: theme.text, fontSize: 19, fontWeight: "800" }}>{option.title}</Text><Text style={{ color: theme.muted, fontSize: 15, lineHeight: 22 }}>{option.description}</Text></View>
        <Switch value={option.value} onValueChange={(value) => updateSetting(option.key, value)} accessibilityLabel={option.title} trackColor={{ true: theme.accent }} />
      </View>)}
      <Text style={{ color: theme.muted, lineHeight: 22, marginTop: 16 }}>Settings are stored on this device. High contrast and data saver remain enabled after restarting the app.</Text>
    </View>
  );
}
const styles = StyleSheet.create({ container: { padding: 18, gap: 14 }, heading: { fontSize: 24, fontWeight: "800", marginBottom: 6 }, option: { borderWidth: 1, borderRadius: 14, padding: 16, flexDirection: "row", alignItems: "center", gap: 12 } });
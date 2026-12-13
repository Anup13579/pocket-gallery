import React, { createContext, useContext } from "react";
export type AppSettings = { highContrast: boolean; dataSaver: boolean };
export type Theme = { background: string; surface: string; text: string; muted: string; accent: string; border: string };
type ContextValue = { settings: AppSettings; updateSetting: (key: keyof AppSettings, value: boolean) => Promise<void>; theme: Theme };
export const SettingsContext = createContext<ContextValue | null>(null);
export function useAppSettings() {
  const value = useContext(SettingsContext);
  if (!value) throw new Error("SettingsContext is missing");
  return value;
}
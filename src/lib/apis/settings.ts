import { fetcher } from "../fetch-server";
import { SettingsType } from "../types/settings";

export async function getSettings(): Promise<SettingsType> {
  const res = await fetcher<any>(`/settings`);
  return res.data.settings;
}
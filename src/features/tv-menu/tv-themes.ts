export const TV_THEMES = [
  { id: "pizarra", label: "Pizarra con fuego" },
  { id: "christmas", label: "Navidad" },
  { id: "valentine", label: "14 de febrero" },
  { id: "july4", label: "4 de julio" },
  { id: "halloween", label: "Halloween" },
] as const;

export type TvTheme = (typeof TV_THEMES)[number]["id"];
export type SeasonalTvTheme = Exclude<TvTheme, "pizarra">;
export const DEFAULT_TV_THEME: TvTheme = "pizarra";

export function readTvTheme(value: string | null): TvTheme {
  return TV_THEMES.find(({ id }) => id === value)?.id ?? DEFAULT_TV_THEME;
}

export const TV_INTENSITIES = [
  { id: "soft", label: "Suave" },
  { id: "balanced", label: "Equilibrado" },
  { id: "bold", label: "Marcado" },
] as const;

export type TvIntensity = (typeof TV_INTENSITIES)[number]["id"];

export function readTvIntensity(value: string | null): TvIntensity {
  return TV_INTENSITIES.find(({ id }) => id === value)?.id ?? "balanced";
}

export function tvMenuHref(theme: TvTheme, recording: boolean, intensity: TvIntensity = "balanced") {
  const params = new URLSearchParams();
  if (recording) params.set("recording", "1");
  if (theme !== DEFAULT_TV_THEME) params.set("theme", theme);
  if (intensity !== "balanced") params.set("intensity", intensity);
  const query = params.toString();
  return query ? `/tv-menu?${query}` : "/tv-menu";
}

import { Locale } from "./i18n/routing";

export interface LocaleRecord {
  value: Locale;
  label: string;
}

export interface CategoryTheme {
  accent: string;
  accentSoft: string;
  surface: string;
  border: string;
  glow: string;
  text: string;
  muted: string;
  hero: string;
}

export const ADSENSE_CLIENT = "ca-pub-5531038608701888";

export const ADSENSE_SLOTS = {
  homeBanner: "1729125693",
  detailRecommend: "3954501224",
} as const;

export const LOCALE_OPTIONS: Array<LocaleRecord> = [
  {
    value: "en-US",
    label: "English",
  },
  {
    value: "ja-JP",
    label: "日本語",
  },
];

export const DEFAULT_CATEGORY_THEME: CategoryTheme = {
  accent: "#D85D3F",
  accentSoft: "rgba(216, 93, 63, 0.14)",
  surface: "linear-gradient(145deg, rgba(10, 23, 38, 0.96), rgba(16, 34, 54, 0.9))",
  border: "rgba(242, 230, 207, 0.14)",
  glow: "rgba(216, 93, 63, 0.18)",
  text: "#F8EFE2",
  muted: "rgba(242, 230, 207, 0.76)",
  hero: "linear-gradient(135deg, rgba(10, 23, 38, 0.98), rgba(17, 39, 61, 0.94) 52%, rgba(102, 49, 34, 0.88))",
};

export const CATEGORY_THEME_MAP: Record<string, CategoryTheme> = {
  action: {
    accent: "#D85D3F",
    accentSoft: "rgba(216, 93, 63, 0.14)",
    surface: "linear-gradient(145deg, rgba(10, 23, 38, 0.96), rgba(18, 36, 55, 0.88))",
    border: "rgba(242, 230, 207, 0.16)",
    glow: "rgba(216, 93, 63, 0.2)",
    text: "#F9EFE2",
    muted: "rgba(242, 230, 207, 0.76)",
    hero: "linear-gradient(140deg, rgba(10, 23, 38, 0.98), rgba(18, 34, 54, 0.94) 45%, rgba(114, 51, 35, 0.88))",
  },
  adventure: {
    accent: "#D7AD5B",
    accentSoft: "rgba(215, 173, 91, 0.14)",
    surface: "linear-gradient(145deg, rgba(13, 25, 37, 0.96), rgba(20, 38, 53, 0.88))",
    border: "rgba(242, 230, 207, 0.16)",
    glow: "rgba(215, 173, 91, 0.18)",
    text: "#FFF4E2",
    muted: "rgba(248, 234, 207, 0.78)",
    hero: "linear-gradient(140deg, rgba(10, 23, 38, 0.98), rgba(18, 36, 55, 0.94) 45%, rgba(109, 86, 39, 0.84))",
  },
  boys: {
    accent: "#6C88A3",
    accentSoft: "rgba(108, 136, 163, 0.14)",
    surface: "linear-gradient(145deg, rgba(11, 24, 39, 0.96), rgba(19, 37, 57, 0.9))",
    border: "rgba(242, 230, 207, 0.16)",
    glow: "rgba(108, 136, 163, 0.18)",
    text: "#F5EFE7",
    muted: "rgba(232, 226, 214, 0.74)",
    hero: "linear-gradient(140deg, rgba(10, 23, 38, 0.98), rgba(18, 34, 54, 0.94) 45%, rgba(58, 79, 101, 0.86))",
  },
  shooting: {
    accent: "#B95A44",
    accentSoft: "rgba(185, 90, 68, 0.14)",
    surface: "linear-gradient(145deg, rgba(12, 23, 37, 0.96), rgba(19, 34, 49, 0.9))",
    border: "rgba(242, 230, 207, 0.16)",
    glow: "rgba(185, 90, 68, 0.18)",
    text: "#F8EEE5",
    muted: "rgba(242, 230, 207, 0.76)",
    hero: "linear-gradient(140deg, rgba(10, 23, 38, 0.98), rgba(18, 34, 54, 0.94) 45%, rgba(92, 47, 35, 0.86))",
  },
  stickman: {
    accent: "#E2D3B5",
    accentSoft: "rgba(226, 211, 181, 0.14)",
    surface: "linear-gradient(145deg, rgba(11, 22, 35, 0.96), rgba(20, 34, 49, 0.9))",
    border: "rgba(242, 230, 207, 0.18)",
    glow: "rgba(226, 211, 181, 0.16)",
    text: "#FFF8EF",
    muted: "rgba(242, 230, 207, 0.8)",
    hero: "linear-gradient(140deg, rgba(10, 23, 38, 0.98), rgba(18, 34, 54, 0.94) 45%, rgba(96, 82, 56, 0.84))",
  },
};

export const getCategoryTheme = (alias?: string | null): CategoryTheme => {
  if (!alias) {
    return DEFAULT_CATEGORY_THEME;
  }

  return CATEGORY_THEME_MAP[alias] ?? DEFAULT_CATEGORY_THEME;
};

export type ThemeId = "paper" | "obsidian" | "slate" | "sage";

export interface PortfolioTheme {
  id: ThemeId;
  label: string;
  shortLabel: string;
  mode: "light" | "dark";
  swatch: [string, string, string];
  chart: {
    retentionBar: string;
    churnLine: string;
    flaggedBar: string;
    riskLine: string;
    grid: string;
    axis: string;
    axisAlt: string;
    tooltipBg: string;
    tooltipBorder: string;
    tooltipText: string;
  };
}

export const PORTFOLIO_THEMES: PortfolioTheme[] = [
  {
    id: "paper",
    label: "Editorial Paper",
    shortLabel: "Paper",
    mode: "light",
    swatch: ["#F4F2EC", "#5C2D12", "#EFC96A"],
    chart: {
      retentionBar: "#3E9A5C",
      churnLine: "#9E2F6B",
      flaggedBar: "#5C2D12",
      riskLine: "#D4669F",
      grid: "#D9D6CC",
      axis: "#1A1E23",
      axisAlt: "#5C2D12",
      tooltipBg: "#F4F2EC",
      tooltipBorder: "#1A1E23",
      tooltipText: "#1A1E23",
    },
  },
  {
    id: "obsidian",
    label: "Midnight Obsidian",
    shortLabel: "Obsidian",
    mode: "dark",
    swatch: ["#111317", "#E6B85C", "#6CCB8A"],
    chart: {
      retentionBar: "#6CCB8A",
      churnLine: "#E88AB6",
      flaggedBar: "#E6B85C",
      riskLine: "#E88AB6",
      grid: "#2B313C",
      axis: "#E7E2D8",
      axisAlt: "#E6B85C",
      tooltipBg: "#181C23",
      tooltipBorder: "#E6B85C",
      tooltipText: "#F2EFE8",
    },
  },
  {
    id: "slate",
    label: "Nordic Slate",
    shortLabel: "Nordic",
    mode: "light",
    swatch: ["#F1F5F9", "#1C4E80", "#B8D8F2"],
    chart: {
      retentionBar: "#157A6E",
      churnLine: "#8F2D56",
      flaggedBar: "#1C4E80",
      riskLine: "#C84B78",
      grid: "#CAD6E2",
      axis: "#0F2137",
      axisAlt: "#1C4E80",
      tooltipBg: "#F1F5F9",
      tooltipBorder: "#0F2137",
      tooltipText: "#0F2137",
    },
  },
  {
    id: "sage",
    label: "Matcha Sage",
    shortLabel: "Sage",
    mode: "light",
    swatch: ["#F0F3EE", "#245938", "#E2CE98"],
    chart: {
      retentionBar: "#2D7A4D",
      churnLine: "#9A4428",
      flaggedBar: "#245938",
      riskLine: "#C4633D",
      grid: "#CBD6C7",
      axis: "#17261C",
      axisAlt: "#245938",
      tooltipBg: "#F0F3EE",
      tooltipBorder: "#17261C",
      tooltipText: "#17261C",
    },
  },
];

export const DEFAULT_THEME_ID: ThemeId = "paper";

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return PORTFOLIO_THEMES.some((theme) => theme.id === value);
}

export function getThemeById(id: ThemeId): PortfolioTheme {
  return PORTFOLIO_THEMES.find((theme) => theme.id === id) ?? PORTFOLIO_THEMES[0];
}

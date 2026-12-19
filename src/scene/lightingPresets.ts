// Studio / Lab Lighting Presets for the Future Gadget Lab Cast Showcase
// Keeps night scenes luminous slate-blue (never flat black) and uses ACESFilmicToneMapping.
import type { SiteLight } from "../kit/paint";
import type { V3 } from "../kit/skeleton";

export type LightingPresetId = "afternoon" | "sunset" | "night";

export interface LightingPreset {
  id: LightingPresetId;
  label: string;
  backgroundHex: string;
  fogHex: string;
  sunDir: V3;
  sunHex: string;
  sunIntensity: number;
  hemiSkyHex: string;
  hemiGroundHex: string;
  hemiIntensity: number;
  lampOn: boolean;
  lampIntensity: number;
  shadowHex: string;
  shadowStrength: number;
  shadowLength: number;
  siteLight: SiteLight;
}

export const LAMP_WORLD_POS: [number, number, number] = [2.62, 1.72, -0.42];
export const NIXIE_WORLD_POS: [number, number, number] = [-2.55, 0.92, -0.35];

export const LIGHTING_PRESETS: Record<LightingPresetId, LightingPreset> = {
  afternoon: {
    id: "afternoon",
    label: "Studio Day",
    backgroundHex: "#F1ECE3",
    fogHex: "#F1ECE3",
    sunDir: [0.46, 0.84, 0.56],
    sunHex: "#FFF7EB",
    sunIntensity: 1.55,
    hemiSkyHex: "#F6F4FA",
    hemiGroundHex: "#D5BFA4",
    hemiIntensity: 1.15,
    lampOn: false,
    lampIntensity: 0,
    shadowHex: "#44364C",
    shadowStrength: 0.36,
    shadowLength: 1.0,
    siteLight: {
      color: "#FFFDF9",
      ambient: "#F3EFF8",
      skyColor: "#F8F6FC",
      groundColor: "#E3D3C1",
      fogColor: "#F1ECE3",
      fogDensity: 0.016,
      lightDir: [0.46, 0.84, 0.56],
      lamps: [
        {
          pos: NIXIE_WORLD_POS,
          color: "#FF9F48",
          strength: 0.14,
          reach: 3.4,
        },
      ],
    },
  },
  sunset: {
    id: "sunset",
    label: "Akiba Dusk",
    backgroundHex: "#EED6C2",
    fogHex: "#EED6C2",
    sunDir: [-0.72, 0.44, 0.54],
    sunHex: "#FFD2A1",
    sunIntensity: 1.7,
    hemiSkyHex: "#FFE1CC",
    hemiGroundHex: "#A67C6E",
    hemiIntensity: 0.95,
    lampOn: true,
    lampIntensity: 2.2,
    shadowHex: "#4B2E46",
    shadowStrength: 0.42,
    shadowLength: 1.65,
    siteLight: {
      color: "#FFE9D1",
      ambient: "#DFCBE0",
      skyColor: "#F2DFF0",
      groundColor: "#C5A092",
      fogColor: "#EED6C2",
      fogDensity: 0.02,
      lightDir: [-0.72, 0.44, 0.54],
      lamps: [
        {
          pos: LAMP_WORLD_POS,
          color: "#FFBE73",
          strength: 0.28,
          reach: 5.8,
        },
        {
          pos: NIXIE_WORLD_POS,
          color: "#FF9038",
          strength: 0.24,
          reach: 4.0,
        },
      ],
    },
  },
  night: {
    id: "night",
    label: "Lab Night",
    backgroundHex: "#2E3952",
    fogHex: "#2E3952",
    sunDir: [-0.36, 0.78, 0.52],
    sunHex: "#B8CBEB",
    sunIntensity: 0.95,
    hemiSkyHex: "#7A94C2",
    hemiGroundHex: "#494158",
    hemiIntensity: 0.9,
    lampOn: true,
    lampIntensity: 6.2,
    shadowHex: "#1E1B2E",
    shadowStrength: 0.5,
    shadowLength: 1.15,
    siteLight: {
      color: "#CBD9F5",
      ambient: "#8FA4CE",
      skyColor: "#9AB2DE",
      groundColor: "#6B647F",
      fogColor: "#2E3952",
      fogDensity: 0.024,
      lightDir: [-0.36, 0.78, 0.52],
      lamps: [
        {
          pos: LAMP_WORLD_POS,
          color: "#FFC678",
          strength: 0.64,
          reach: 6.5,
        },
        {
          pos: NIXIE_WORLD_POS,
          color: "#FF8F33",
          strength: 0.42,
          reach: 4.5,
        },
      ],
    },
  },
};

export const LIGHTING_LIST: LightingPreset[] = [
  LIGHTING_PRESETS.afternoon,
  LIGHTING_PRESETS.sunset,
  LIGHTING_PRESETS.night,
];

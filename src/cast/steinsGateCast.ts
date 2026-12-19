// Steins;Gate — Expanded 9-Character Cast Definitions, 7 Gestures & 12 Fast-Cut Expressions
// Translates both the Core Lab (4) and Expanded Cast & Expression Reference Guide (5 new + 5 dramatic expressions).
import type { Style3 } from "../kit/build";
import type { ChainSway } from "../kit/clothPhysics";
import { ANKLE_Y, walkCycle } from "../kit/motion";
import { DIM, local, type Face, type Pose3, type V3 } from "../kit/skeleton";

export type CharacterId =
  | "okabe"
  | "kurisu"
  | "mayuri"
  | "daru"
  | "braun"
  | "luka"
  | "faris"
  | "moeka"
  | "rounder";

export type CastGroupId = "all" | "core" | "expanded";
export type GestureMode = "idle" | "signature" | "laugh" | "point" | "think" | "shock" | "walk";
export type EmotionMode =
  | "default"
  | "smug"
  | "excited"
  | "happy"
  | "tsundere"
  | "serious"
  | "panic"
  | "desperation"
  | "defeat"
  | "resolve"
  | "horror"
  | "stillness";

export const CAST_GROUPS: { id: CastGroupId; label: string; count: number }[] = [
  { id: "all", label: "All Cast", count: 9 },
  { id: "core", label: "Core Lab", count: 4 },
  { id: "expanded", label: "New Cast", count: 5 },
];

export const GESTURE_LIST: { id: GestureMode; label: string }[] = [
  { id: "idle", label: "Idle" },
  { id: "signature", label: "Signature" },
  { id: "laugh", label: "Laugh" },
  { id: "point", label: "Point" },
  { id: "think", label: "Think" },
  { id: "shock", label: "Shock" },
  { id: "walk", label: "Walk" },
];

export const EMOTION_LIST: { id: EmotionMode; label: string; beatHint?: string }[] = [
  { id: "default", label: "Default" },
  { id: "smug", label: "Smug", beatHint: "Deadpan Mad-Scientist Smirk" },
  { id: "excited", label: "Excited" },
  { id: "happy", label: "Warm Smile", beatHint: "Mayuri Warm Smile" },
  { id: "tsundere", label: "Flustered" },
  { id: "serious", label: "Focus", beatHint: "Analytical Focus / Typing" },
  { id: "panic", label: "Shock", beatHint: "Reading Steiner / Startled Fear" },
  { id: "desperation", label: "Desperate", beatHint: "Frantic Desperation / Urgent Determination" },
  { id: "defeat", label: "Defeat", beatHint: "Hollow Defeat / Quiet Dread" },
  { id: "resolve", label: "Resolve", beatHint: "Loophole Resolve" },
  { id: "horror", label: "Horror", beatHint: "Past-Self Pure Horror" },
  { id: "stillness", label: "Stillness", beatHint: "Unconscious Stillness" },
];

/** World scale: 1 D (head width) = 0.5 m. At size=1.0, standing height sole-to-crown is ~1.605 m (160.5 cm). */
export const D_SCALE = 0.5;
export const BASE_HEIGHT_CM = 160.5;

export interface CastMember {
  id: CharacterId;
  group: "core" | "expanded";
  labNumber: string;
  name: string;
  shortName: string;
  heightCm: number;
  heightImperial: string;
  build: string;
  faceShape: string;
  keyAnchor: string;
  outfitNotes: string;
  hairEyeNotes: string;
  sceneNotes?: string;
  accentHex: string;
  lineupX: number;
  lineupTurn: number;
  style: Style3;
}

export interface LineupSlot {
  member: CastMember;
  x: number;
  turn: number;
}

const SKIN_WHITE = "#FCEEE5";
const SKIN_PALE = "#FBF2EE";
const SKIN_WARM = "#F5E1D0";
const SKIN_SHADE: [number, number, number] = [0.87, 0.8, 0.89];

export const CAST_LIST: CastMember[] = [
  // --- Core Future Gadget Lab (4) ---
  {
    id: "mayuri",
    group: "core",
    labNumber: "002",
    name: "Mayuri Shiina",
    shortName: "Mayuri",
    heightCm: 152,
    heightImperial: "5'0\"",
    build: "Petite, light frame",
    faceShape: "Round, youthful, extra cute",
    keyAnchor: "Blue tunic dress & cloche hat",
    outfitNotes:
      "Light periwinkle-blue tunic dress with navy collar, 3D swinging ribbon bow & hem trim, rounded cloche hat with fluttering side ribbons, dark stockings, strap shoes.",
    hairEyeNotes:
      "Large sparkling sky-blue eyes with cute lashes; short jet-black bob with soft wispy 3D straight bangs and bouncy curled ends.",
    sceneNotes: "Warm Smile (3C), Startled Fear (4A), Quiet Dread (5B)",
    accentHex: "#6D93D6",
    lineupX: -1.62,
    lineupTurn: 0.14,
    style: {
      skin: SKIN_WHITE,
      skinShade: SKIN_SHADE,
      width: 0.92,
      headScale: [1.04, 0.96],
      cheekFull: 0.052,
      limbScale: 0.94,
      size: 152 / BASE_HEIGHT_CM,
      legColor: "#292434",
      shoeColor: "#333A5C",
      seed: 202,
      clothes: [
        { t: "plain", color: "#9EC0F5" },
        { t: "band", s0: 0, s1: 0.28, color: "#292434" },
      ],
      chestRibbon: {
        color: "#2F4578",
        length: 0.22,
      },
      tunicSkirt: {
        pattern: "tunic",
        color: "#9EC0F5",
        trimColor: "#2F4578",
        collarColor: "#2F4578",
        buttonColor: "#F7F3EA",
        length: 0.57,
        flare: 0.66,
      },
      upperSleeve: {
        color: "#9EC0F5",
        cuffColor: "#2F4578",
        coverage: 0.36,
      },
      glove: {
        color: "#9EC0F5",
        cuffColor: "#2F4578",
        trimColor: "#F7F3EA",
        finish: "fabric",
      },
      hair: {
        style: "bob",
        color: "#1F1A24",
        shade: [0.54, 0.52, 0.68],
        theta: 0.92,
        vol: 0.026,
        length: 0.56,
      },
      hat: {
        t: "cloche",
        color: "#84A9E8",
        band: "#2F4578",
      },
    },
  },
  {
    id: "okabe",
    group: "core",
    labNumber: "001",
    name: "Okabe Rintarou",
    shortName: "Okabe",
    heightCm: 177,
    heightImperial: "5'10\"",
    build: "Tall, lean, slightly hunched",
    faceShape: "Narrow jaw & chin stubble",
    keyAnchor: "White lab coat & flip phone",
    outfitNotes:
      "Seamless unbuttoned knee-length white lab coat with upturned collar, notched lapels & red chest-pocket pen over grey T-shirt, dark olive-brown trousers, worn brown shoes, retro flip phone.",
    hairEyeNotes:
      "Sharp golden-olive eyes; ruffled dark charcoal-black tousled hair with outward temple tufts and slender forehead wisps.",
    sceneNotes: "Smirk (1A), Reading Steiner (3C), Desperation (4B/5A), Defeat (6A), Resolve & Horror (7A)",
    accentHex: "#3C5E56",
    lineupX: -0.56,
    lineupTurn: 0.08,
    style: {
      skin: SKIN_WHITE,
      skinShade: SKIN_SHADE,
      width: 0.9,
      headScale: [0.92, 1.05],
      cheekFull: -0.05,
      limbScale: 0.98,
      size: 177 / BASE_HEIGHT_CM,
      legColor: "#3A4B42",
      shoeColor: "#6F482D",
      seed: 101,
      mark: { t: "stubble" },
      clothes: [
        { t: "plain", color: "#C2C3C8" },
        { t: "band", s0: 0, s1: 0.28, color: "#4D4838" },
      ],
      coatTail: {
        color: "#F4F6F9",
        lining: "#D9E0EB",
        lapelColor: "#FFFFFF",
        collarHeight: 0.18,
        length: 0.86,
        openAngle: 0.39,
        flare: 0.36,
        pocketPen: { color: "#C6363A", pocketColor: "#E7ECF2" },
        buttons: { color: "#C8CFD9", n: 3 },
      },
      upperSleeve: {
        color: "#F4F6F9",
        cuffColor: "#E4EAF2",
        coverage: 0.9,
      },
      glove: {
        color: "#F2F4F8",
        cuffColor: "#D9E0EB",
        finish: "fabric",
      },
      hair: {
        style: "swept",
        color: "#1D2129",
        shade: [0.46, 0.5, 0.62],
        theta: 0.94,
        vol: 0.022,
      },
    },
  },
  {
    id: "kurisu",
    group: "core",
    labNumber: "004",
    name: "Kurisu Makise",
    shortName: "Kurisu",
    heightCm: 160,
    heightImperial: "5'3\"",
    build: "Slender, upright, composed",
    faceShape: "Delicate soft oval, expressive",
    keyAnchor: "Silky auburn hair & swinging red tie",
    outfitNotes:
      "Crisp white dress shirt with untucked hem & 3D swinging red necktie, seamless unbuttoned tan cropped anime jacket with folded collar, lapels & pushed-up rolled sleeves, belted dark shorts, black tights, brown lace-up boots.",
    hairEyeNotes:
      "Luminous periwinkle-violet anime eyes with elegant winged lashes; silky layered waist-length chestnut-red hair with 3D side-swept bangs.",
    sceneNotes: "Analytical Focus (4B), Urgent Determination (4B), Unconscious Stillness (7A)",
    accentHex: "#B83B3B",
    lineupX: 0.48,
    lineupTurn: -0.08,
    style: {
      skin: SKIN_WHITE,
      skinShade: SKIN_SHADE,
      width: 0.87,
      headScale: [0.96, 1.0],
      cheekFull: -0.01,
      limbScale: 0.93,
      size: 160 / BASE_HEIGHT_CM,
      legColor: "#231E29",
      shoeColor: "#5E3B27",
      bootCuff: 0.32,
      seed: 404,
      clothes: [
        { t: "plain", color: "#FAF8F4" },
        { t: "band", s0: 0, s1: 0.26, color: "#2D2935" },
        { t: "belt", s: 0.22, h: 0.068, color: "#523727", buckle: "#DDD7CC" },
        { t: "collar", s0: 0.99, s1: 1.22, a: 0.42, color: "#FAF8F4" },
      ],
      coatTail: {
        color: "#C9A67F",
        lining: "#9E7C5A",
        lapelColor: "#D8BA96",
        collarHeight: 0.15,
        length: 0.06,
        openAngle: 0.47,
        flare: 0.22,
        buttons: { color: "#6E533B", n: 2 },
      },
      upperSleeve: {
        color: "#C9A67F",
        cuffColor: "#E0C5A2",
        coverage: 0.54,
      },
      glove: {
        color: "#523727",
        cuffColor: "#C9A67F",
        trimColor: "#CE2B36",
        finish: "leather",
      },
      swingTie: {
        color: "#CE2B36",
        length: 0.56,
        width: 0.088,
      },
      hair: {
        style: "longStraight",
        color: "#BA4C35",
        shade: [0.66, 0.48, 0.6],
        theta: 0.95,
        vol: 0.028,
        length: 1.56,
      },
    },
  },
  {
    id: "daru",
    group: "core",
    labNumber: "003",
    name: 'Itaru "Daru" Hashida',
    shortName: "Daru",
    heightCm: 164,
    heightImperial: "5'4.5\"",
    build: "Heavy-set, chubby, wide frame",
    faceShape: "Broad round, full cheeks",
    keyAnchor: "Olive cap & rectangular glasses",
    outfitNotes:
      "Forward-facing olive-green baseball cap, unbuttoned pale cream collared overshirt over ochre-amber T-shirt, loose khaki cargo shorts, pale sneakers.",
    hairEyeNotes:
      "Small dark eyes behind sleek rectangular wire-rimmed glasses; 3D dark brown hair & sideburns peeking under cap.",
    sceneNotes: "Focused Typing (3C / Lab Background)",
    accentHex: "#5E7443",
    lineupX: 1.62,
    lineupTurn: -0.14,
    style: {
      skin: SKIN_WHITE,
      skinShade: SKIN_SHADE,
      width: 1.54,
      belly: 0.34,
      headScale: [1.14, 0.95],
      cheekFull: 0.085,
      limbScale: 1.18,
      size: 164 / BASE_HEIGHT_CM,
      shoeColor: "#DFDBD0",
      seed: 303,
      mark: { t: "glasses", color: "#363340" },
      clothes: [
        { t: "plain", color: "#EBE4CE" },
        { t: "band", s0: 0, s1: 0.36, color: "#625E48" },
        { t: "pocket", ang: 1.45, s0: 0.08, s1: 0.28, w: 0.2, color: "#54503D" },
        { t: "pocket", ang: -1.45, s0: 0.08, s1: 0.28, w: 0.2, color: "#54503D" },
        { t: "open", s0: 0.36, s1: 1.22, a0: 0.44, a1: 0.52, inner: "#DE9A43" },
        { t: "collar", s0: 1.0, s1: 1.22, a: 0.5, color: "#DFD7BF" },
        { t: "pocket", ang: -0.78, s0: 0.64, s1: 0.85, w: 0.18, color: "#DED6BE" },
        { t: "buttons", ang: 0.6, s0: 0.48, s1: 0.88, n: 3, r: 0.022, color: "#6A6254" },
      ],
      upperSleeve: {
        color: "#EBE4CE",
        cuffColor: "#DFD7BF",
        coverage: 0.44,
      },
      glove: {
        color: "#5D7342",
        cuffColor: "#EBE4CE",
        trimColor: "#DE9A43",
        finish: "fabric",
      },
      hair: {
        style: "shortCap",
        color: "#463325",
        shade: [0.58, 0.54, 0.66],
        theta: 1.15,
        vol: 0.018,
      },
      hat: {
        t: "cap",
        color: "#5D7342",
        visor: "#4A5C34",
        accent: "#E3DCC8",
      },
    },
  },

  // --- Expanded Cast (5 New Characters from Reference Guide) ---
  {
    id: "faris",
    group: "expanded",
    labNumber: "007",
    name: "Faris NyanNyan (Rumiho Akiha)",
    shortName: "Faris",
    heightCm: 143,
    heightImperial: "4'8\"",
    build: "Petite, energetic, bouncy",
    faceShape: "Round, youthful heart",
    keyAnchor: "Pink twin-tails & cat-ear maid headband",
    outfitNotes:
      "Frilly black-and-white maid cafe uniform with white scalloped lace apron, bubblegum-pink waist sash, 3D swinging pink chest ribbon bow, puff sleeves, white stockings, black maid shoes.",
    hairEyeNotes:
      "Large sparkling violet-blue eyes; voluminous bubblegum-pink hair tied into high bouncy physics twin-tails with thick side-swept bangs and prominent black cat ears.",
    sceneNotes: "Scenes 3B & 6A · Shortest character in the entire cast",
    accentHex: "#E868AC",
    lineupX: -2.0,
    lineupTurn: 0.16,
    style: {
      skin: SKIN_WHITE,
      skinShade: SKIN_SHADE,
      width: 0.86,
      headScale: [1.06, 0.95],
      cheekFull: 0.056,
      limbScale: 0.9,
      size: 143 / BASE_HEIGHT_CM,
      legColor: "#EAE5DC",
      legOutline: true,
      shoeColor: "#231F2B",
      seed: 707,
      clothes: [
        { t: "plain", color: "#231F2B" },
        { t: "band", s0: 0, s1: 0.24, color: "#EAE5DC" },
      ],
      chestRibbon: {
        color: "#F472B6",
        length: 0.24,
      },
      tunicSkirt: {
        pattern: "maid",
        color: "#231F2B",
        skirtColor: "#231F2B",
        trimColor: "#F472B6",
        collarColor: "#FFFFFF",
        length: 0.54,
        flare: 0.74,
      },
      upperSleeve: {
        color: "#231F2B",
        cuffColor: "#FFFFFF",
        coverage: 0.34,
      },
      glove: {
        color: "#FAF7FA",
        cuffColor: "#F472B6",
        trimColor: "#231F2B",
        finish: "fabric",
      },
      hair: {
        style: "twinTails",
        color: "#F58EC2",
        shade: [0.76, 0.52, 0.72],
        theta: 0.94,
        vol: 0.028,
        length: 1.15,
      },
      hat: {
        t: "catMaid",
        color: "#221D28",
        accent: "#F472B6",
        lace: "#FFFFFF",
      },
    },
  },
  {
    id: "luka",
    group: "expanded",
    labNumber: "006",
    name: "Luka Urushibara",
    shortName: "Luka",
    heightCm: 161,
    heightImperial: "5'3.5\"",
    build: "Very slender, delicate",
    faceShape: "Soft, narrow oval",
    keyAnchor: "Red-and-white shrine robes & pager",
    outfitNotes:
      "Traditional Japanese shrine attire: crisp white kosode top with folded vermilion-trimmed collar and wide sleeves, bright vermilion-red pleated hakama with white obi knot, white tabi socks, red sandals, retro pager.",
    hairEyeNotes:
      "Large soft dark-brown eyes with long delicate lashes; straight glossy black hair cut just past the chin with neat parted bangs framing the cheeks.",
    sceneNotes: "Scenes 3A & 6A · Effortlessly delicate & graceful",
    accentHex: "#D62B2B",
    lineupX: -1.0,
    lineupTurn: 0.1,
    style: {
      skin: SKIN_WHITE,
      skinShade: SKIN_SHADE,
      width: 0.85,
      headScale: [0.94, 1.01],
      cheekFull: 0.015,
      limbScale: 0.9,
      size: 161 / BASE_HEIGHT_CM,
      legColor: "#EAE5DC",
      legOutline: true,
      shoeColor: "#C8282B",
      seed: 606,
      clothes: [
        { t: "plain", color: "#FAF8F4" },
        { t: "band", s0: 0, s1: 0.3, color: "#D62B2B" },
      ],
      tunicSkirt: {
        pattern: "hakama",
        color: "#FAF8F4",
        skirtColor: "#D62B2B",
        trimColor: "#B81D24",
        collarColor: "#D62B2B",
        length: 0.68,
        flare: 0.58,
      },
      upperSleeve: {
        color: "#FAF8F4",
        cuffColor: "#E8E2D8",
        coverage: 0.72,
      },
      glove: {
        color: "#FAF8F4",
        cuffColor: "#D62B2B",
        trimColor: "#B81D24",
        finish: "fabric",
      },
      hair: {
        style: "lukaParted",
        color: "#1B1925",
        shade: [0.46, 0.48, 0.66],
        theta: 0.94,
        vol: 0.024,
        length: 0.62,
      },
    },
  },
  {
    id: "moeka",
    group: "expanded",
    labNumber: "005",
    name: "Moeka Kiryu",
    shortName: "Moeka",
    heightCm: 167,
    heightImperial: "5'5.5\"",
    build: "Tall, slender, slouched",
    faceShape: "Long, narrow oval, pale",
    keyAnchor: "Glasses, muted coat & glowing phone",
    outfitNotes:
      "Muted beige-olive trench-style jacket over simple dark top, dark pants, dark shoes, and a glowing flip phone held tightly in both hands.",
    hairEyeNotes:
      "Quiet guarded dark eyes behind thin dark-rimmed rectangular glasses; shoulder-length slightly messy reddish-brown hair with long bangs shadowing her brow.",
    sceneNotes: "Scenes 3B & 4A · Gaze locked downward on glowing phone screen",
    accentHex: "#8F6A52",
    lineupX: 0.0,
    lineupTurn: 0.02,
    style: {
      skin: SKIN_PALE,
      skinShade: [0.85, 0.8, 0.88],
      width: 0.89,
      headScale: [0.91, 1.05],
      cheekFull: -0.04,
      limbScale: 0.96,
      size: 167 / BASE_HEIGHT_CM,
      legColor: "#282630",
      shoeColor: "#3A312E",
      seed: 505,
      mark: { t: "glasses", color: "#32303B" },
      clothes: [
        { t: "plain", color: "#36333D" },
        { t: "band", s0: 0, s1: 0.28, color: "#282630" },
      ],
      coatTail: {
        color: "#B8AB90",
        lining: "#8C7F66",
        lapelColor: "#C8BCA2",
        collarHeight: 0.14,
        length: 0.62,
        openAngle: 0.35,
        flare: 0.28,
        buttons: { color: "#5E5444", n: 3 },
      },
      upperSleeve: {
        color: "#B8AB90",
        cuffColor: "#9E9176",
        coverage: 0.84,
      },
      glove: {
        color: "#36333D",
        cuffColor: "#B8AB90",
        trimColor: "#5E5444",
        finish: "fabric",
      },
      hair: {
        style: "moekaMessy",
        color: "#8C4234",
        shade: [0.58, 0.42, 0.54],
        theta: 0.95,
        vol: 0.026,
        length: 0.86,
      },
    },
  },
  {
    id: "rounder",
    group: "expanded",
    labNumber: "SERN",
    name: "SERN Agent (Rounder)",
    shortName: "Rounder",
    heightCm: 181,
    heightImperial: "5'11\"",
    build: "Broad, athletic tactical",
    faceShape: "Concealed balaclava & visor",
    keyAnchor: "All-black tactical gear, visor & SMG",
    outfitNotes:
      "Matte-black tactical vest with chest pouches & shoulder straps over dark tactical fatigues, combat boots, gloves, ballistic helmet with tinted visor, compact suppressed SMG.",
    hairEyeNotes:
      "Completely obscured by dark knit balaclava and tinted tactical visor to maximize cold, faceless menace.",
    sceneNotes: "Scene 4A · SERN Raid tactical silhouette",
    accentHex: "#3D4454",
    lineupX: 1.0,
    lineupTurn: -0.1,
    style: {
      skin: "#262A34",
      skinShade: [0.54, 0.58, 0.7],
      rimLight: 0.32,
      width: 1.15,
      belly: 0.04,
      headScale: [0.99, 1.01],
      cheekFull: 0,
      limbScale: 1.12,
      size: 181 / BASE_HEIGHT_CM,
      legColor: "#242832",
      shoeColor: "#262A34",
      bootCuff: 0.36,
      seed: 909,
      mark: { t: "balaclava" },
      clothes: [
        { t: "plain", color: "#252933" },
        { t: "band", s0: 0, s1: 0.34, color: "#1E222B" },
        { t: "tacticalVest", color: "#2C303C", strap: "#3E4454", pouch: "#3E4454" },
      ],
      upperSleeve: {
        color: "#2C303C",
        cuffColor: "#3E4454",
        coverage: 0.86,
      },
      glove: {
        color: "#2C303C",
        cuffColor: "#3E4454",
        trimColor: "#1E222B",
        finish: "tactical",
      },
      hat: {
        t: "tacticalVisor",
        color: "#2C303C",
        visor: "#1D2A42",
        accent: "#3E4454",
      },
    },
  },
  {
    id: "braun",
    group: "expanded",
    labNumber: "CRT",
    name: "Mr. Braun (Yuugo Tennouji)",
    shortName: "Mr. Braun",
    heightCm: 182,
    heightImperial: "6'0\"",
    build: "Broad, muscular, burly",
    faceShape: "Square, heavy jaw & stubble",
    keyAnchor: "Olive work T-shirt & heavy boots",
    outfitNotes:
      "Slightly fitted dark olive-slate short-sleeve work T-shirt, belted dark utility trousers, and heavy work boots. Towering presence beside CRT televisions.",
    hairEyeNotes:
      "Small intense dark eyes under heavy eyebrows; very short cropped dark-brown crew cut with a slightly receding hairline and light chin stubble.",
    sceneNotes: "Scene 2A · Tallest cast member (182 cm)",
    accentHex: "#55644C",
    lineupX: 2.0,
    lineupTurn: -0.16,
    style: {
      skin: SKIN_WARM,
      skinShade: [0.84, 0.76, 0.84],
      width: 1.28,
      belly: 0.14,
      headScale: [1.08, 0.94],
      cheekFull: -0.02,
      limbScale: 1.34,
      size: 182 / BASE_HEIGHT_CM,
      legColor: "#2D3136",
      shoeColor: "#3D2B22",
      bootCuff: 0.34,
      seed: 808,
      mark: { t: "stubble" },
      clothes: [
        { t: "plain", color: "#4A5448" },
        { t: "band", s0: 0, s1: 0.35, color: "#2D3136" },
        { t: "belt", s: 0.34, h: 0.068, color: "#261F1C", buckle: "#A89A82" },
      ],
      upperSleeve: {
        color: "#4A5448",
        cuffColor: "#3D463B",
        coverage: 0.38,
      },
      glove: {
        color: "#4A5448",
        cuffColor: "#3D2B22",
        trimColor: "#A89A82",
        finish: "leather",
      },
      hair: {
        style: "buzz",
        color: "#362820",
        shade: [0.54, 0.48, 0.56],
        theta: 0.96,
        vol: 0.014,
      },
    },
  },
];

export const CAST_BY_ID: Record<CharacterId, CastMember> = Object.fromEntries(
  CAST_LIST.map((m) => [m.id, m])
) as Record<CharacterId, CastMember>;

/**
 * Compute cleanly spaced studio lineup slots for the active cast group.
 * - "core" (4): original Lab Member spacing (Mayuri, Okabe, Kurisu, Daru).
 * - "expanded" (5): the 5 new Steins;Gate characters in ascending height order.
 * - "all" (9): all 9 characters arranged in ascending height order (143 cm Faris → 182 cm Mr. Braun)
 *   for a crisp animation-studio height comparison sheet!
 */
export function getLineupLayout(group: CastGroupId): LineupSlot[] {
  if (group === "core") {
    const core = CAST_LIST.filter((m) => m.group === "core");
    return core.map((m) => ({ member: m, x: m.lineupX, turn: m.lineupTurn }));
  }
  if (group === "expanded") {
    const exp = CAST_LIST.filter((m) => m.group === "expanded").sort((a, b) => a.heightCm - b.heightCm);
    const xs = [-2.08, -1.04, 0.0, 1.04, 2.08];
    const turns = [0.16, 0.09, 0.0, -0.09, -0.16];
    return exp.map((m, i) => ({ member: m, x: xs[i], turn: turns[i] }));
  }
  // All 9 sorted by ascending height (Faris 143 → Mr. Braun 182) with clean non-overlapping spacing
  const ordered = [...CAST_LIST].sort((a, b) => a.heightCm - b.heightCm);
  const step = 0.94;
  const half = ((ordered.length - 1) * step) / 2;
  return ordered.map((m, i) => {
    const x = Number((-half + i * step).toFixed(3));
    const norm = (i / (ordered.length - 1)) * 2 - 1; // -1..+1
    return { member: m, x, turn: Number((-norm * 0.16).toFixed(3)) };
  });
}

/** Build full anime-style facial expression for all 9 characters × 12 EmotionModes + gesture-synced Default. */
export function buildCastFace(
  id: CharacterId,
  emotion: EmotionMode,
  blink = 0,
  gesture: GestureMode = "signature"
): Face {
  const b = Math.min(1, Math.max(0, blink));

  // SERN Rounder is completely concealed under balaclava & tactical visor (expressionless cold menace)
  if (id === "rounder") {
    return {
      eyes: "closed",
      mouth: "slack",
      blink: 0,
      brows: { ang: -0.1, height: 0 },
    };
  }

  // Gesture-synced default emotion so Laugh, Shock, Think, Point carry instant Steins;Gate energy
  if (emotion === "default") {
    if (gesture === "shock") return buildCastFace(id, "panic", b, "idle");
    if (gesture === "laugh") {
      if (id === "okabe") {
        return {
          irisColor: "#8E7D3E",
          browWeight: "thick",
          noseStyle: "anime",
          blink: b,
          eyes: "sharp",
          lid: 0.62,
          lowerLid: 0.28,
          mouth: "laugh",
          mouthScale: 1.04,
          mouthOpen: 0.98,
          brows: { ang: -0.26, height: 0.044, asym: 0.036 },
        };
      }
      if (id === "mayuri" || id === "faris") {
        return {
          irisColor: id === "faris" ? "#7C64E8" : "#3DA5F2",
          eyelash: "cute",
          noseStyle: "cute",
          browWeight: "delicate",
          blink: b,
          eyes: "arc",
          mouth: id === "faris" ? "cat" : "openSmile",
          mouthScale: 0.96,
          mouthOpen: 0.92,
          brows: { ang: 0.14, height: 0.045 },
          blush: 0.86,
        };
      }
      if (id === "kurisu" || id === "luka") {
        return {
          irisColor: id === "luka" ? "#5A3F32" : "#6A7EE0",
          eyelash: "elegant",
          noseStyle: "cute",
          browWeight: "delicate",
          blink: b,
          eyes: "arc",
          mouth: "openSmile",
          mouthScale: 0.84,
          mouthOpen: 0.72,
          brows: { ang: 0.08, height: 0.036 },
          blush: 0.56,
        };
      }
      if (id === "moeka") {
        return {
          irisColor: "#463A44",
          eyelash: "elegant",
          noseStyle: "cute",
          browWeight: "delicate",
          blink: b,
          eyes: "sharp",
          lid: 0.72,
          look: [0, -0.24],
          mouth: "smile",
          mouthScale: 0.74,
          brows: { ang: 0.06, height: 0.02 },
          blush: 0.28,
        };
      }
      if (id === "braun") {
        return {
          irisColor: "#3A2D26",
          browWeight: "thick",
          noseStyle: "anime",
          blink: b,
          eyes: "arc",
          mouth: "laugh",
          mouthScale: 1.04,
          mouthOpen: 0.92,
          brows: { ang: -0.06, height: 0.036 },
        };
      }
      return {
        browWeight: "thick",
        blink: b,
        eyes: "arc",
        mouth: "laugh",
        mouthScale: 0.96,
        mouthOpen: 0.86,
        brows: { ang: 0.08, height: 0.03 },
      };
    }
    if (gesture === "think") {
      if (id === "okabe") {
        return {
          irisColor: "#8E7D3E",
          browWeight: "thick",
          noseStyle: "anime",
          blink: b,
          eyes: "sharp",
          lid: 0.64,
          lowerLid: 0.18,
          look: [0.42, 0.12],
          mouth: "frown",
          mouthScale: 0.86,
          brows: { ang: -0.22, height: 0.014, asym: 0.025 },
        };
      }
      if (id === "kurisu") {
        return {
          irisColor: "#6A7EE0",
          eyelash: "elegant",
          noseStyle: "cute",
          browWeight: "delicate",
          blink: b,
          eyes: "sharp",
          lid: 0.78,
          lowerLid: 0.16,
          look: [0.45, -0.08],
          mouth: "line",
          mouthScale: 0.82,
          brows: { ang: -0.14, height: 0.018, asym: 0.024 },
          blush: 0.22,
        };
      }
      if (id === "mayuri" || id === "faris") {
        return {
          irisColor: id === "faris" ? "#7C64E8" : "#3DA5F2",
          eyelash: "cute",
          noseStyle: "cute",
          browWeight: "delicate",
          blink: b,
          eyes: "big",
          look: [0.32, -0.22],
          mouth: id === "faris" ? "cat" : "o",
          mouthScale: 0.78,
          mouthOpen: 0.68,
          brows: { ang: 0.14, height: 0.036, asym: 0.02 },
          blush: 0.62,
        };
      }
    }
    if (gesture === "point") {
      if (id === "okabe") {
        return {
          irisColor: "#8E7D3E",
          browWeight: "thick",
          noseStyle: "anime",
          blink: b,
          eyes: "sharp",
          lid: 0.88,
          lowerLid: 0.16,
          mouth: "grit",
          mouthScale: 0.94,
          mouthOpen: 0.84,
          brows: { ang: -0.26, height: 0.022 },
        };
      }
      if (id === "kurisu") {
        return {
          irisColor: "#6A7EE0",
          eyelash: "elegant",
          noseStyle: "cute",
          browWeight: "delicate",
          blink: b,
          eyes: "sharp",
          lid: 0.88,
          lowerLid: 0.14,
          mouth: "openSmile",
          mouthScale: 0.8,
          mouthOpen: 0.62,
          brows: { ang: -0.18, height: 0.02 },
          blush: 0.34,
        };
      }
    }
  }

  // --- OKABE RINTAROU (6 PDF Essential Expressions + full suite) ---
  if (id === "okabe") {
    const base = {
      irisColor: "#8E7D3E",
      browWeight: "thick" as const,
      noseStyle: "anime" as const,
      blink: b,
    };
    switch (emotion) {
      case "smug":
        // PDF 1: Deadpan / Mad-Scientist Smirk (Scene 1A)
        return {
          ...base,
          eyes: "sharp",
          lid: 0.56,
          lowerLid: 0.28,
          mouth: "smirk",
          mouthScale: 1.06,
          mouthTilt: -0.08,
          brows: { ang: -0.22, height: 0.038, asym: 0.046 },
        };
      case "excited":
        return {
          ...base,
          eyes: "sharp",
          lid: 1.0,
          starEyes: true,
          mouth: "laugh",
          mouthScale: 1.02,
          mouthOpen: 0.92,
          brows: { ang: -0.1, height: 0.052 },
        };
      case "panic":
        // PDF 2: Reading Steiner Shock (Scene 3C)
        return {
          ...base,
          eyes: "O",
          shockShrink: true,
          gloomShade: true,
          mouth: "o",
          mouthScale: 0.92,
          mouthOpen: 0.96,
          brows: { ang: 0.28, height: 0.068 },
          sweat: true,
        };
      case "desperation":
        // PDF 3: Frantic Desperation (Scenes 4B & 5A)
        return {
          ...base,
          eyes: "sharp",
          lid: 0.84,
          lowerLid: 0.26,
          eyeBags: true,
          mouth: "grit",
          mouthScale: 1.02,
          mouthOpen: 0.96,
          brows: { ang: -0.34, height: 0.008 },
          sweat: true,
        };
      case "defeat":
        // PDF 4: Hollow Defeat (Scene 6A)
        return {
          ...base,
          eyes: "sharp",
          lid: 0.36,
          lowerLid: 0.1,
          gloomShade: true,
          eyeBags: true,
          look: [0, -0.28],
          mouth: "frown",
          mouthScale: 0.88,
          brows: { ang: 0.16, height: -0.012 },
        };
      case "resolve":
        // PDF 5: Loophole Resolve (Scene 7A)
        return {
          ...base,
          eyes: "sharp",
          lid: 0.56,
          lowerLid: 0.3,
          mouth: "line",
          mouthScale: 0.96,
          brows: { ang: -0.32, height: -0.01 },
        };
      case "horror":
        // PDF 6: Past-Self Pure Horror (Scene 7A Beat 4)
        return {
          ...base,
          eyes: "O",
          shockShrink: true,
          paleTerror: true,
          gloomShade: true,
          eyeBags: true,
          mouth: "gasp",
          mouthScale: 1.12,
          brows: { ang: 0.32, height: 0.07 },
          sweat: true,
        };
      case "stillness":
        return {
          ...base,
          eyes: "closed",
          paleTerror: true,
          mouth: "slack",
          mouthScale: 0.86,
          brows: { ang: 0.04, height: 0.01 },
        };
      case "tsundere":
        return {
          ...base,
          eyes: "sharp",
          lid: 0.74,
          lowerLid: 0.2,
          look: [0.58, 0.04],
          mouth: "pout",
          mouthScale: 0.95,
          brows: { ang: -0.2, height: 0.028 },
          blush: 0.84,
          sweat: true,
        };
      case "serious":
        return {
          ...base,
          eyes: "sharp",
          lid: 0.58,
          lowerLid: 0.2,
          gloomShade: true,
          mouth: "frown",
          mouthScale: 0.92,
          brows: { ang: -0.26, height: -0.008 },
        };
      case "happy":
        return {
          ...base,
          eyes: "arc",
          mouth: "openSmile",
          mouthScale: 0.96,
          mouthOpen: 0.84,
          brows: { ang: 0.08, height: 0.04 },
          blush: 0.28,
        };
      default:
        return {
          ...base,
          eyes: "sharp",
          lid: 0.68,
          lowerLid: 0.14,
          mouth: gesture === "idle" ? "frown" : "smirk",
          mouthScale: gesture === "idle" ? 0.86 : 1.08,
          brows: { ang: -0.14, height: 0.018, asym: 0.024 },
        };
    }
  }

  // --- KURISU MAKISE (3 PDF Essential Expressions + full suite) ---
  if (id === "kurisu") {
    const base = {
      irisColor: "#6A7EE0",
      eyelash: "elegant" as const,
      noseStyle: "cute" as const,
      browWeight: "delicate" as const,
      blink: b,
    };
    switch (emotion) {
      case "smug":
        return {
          ...base,
          eyes: "sharp",
          lid: 0.74,
          lowerLid: 0.24,
          mouth: "smirk",
          mouthScale: 1.04,
          brows: { ang: -0.1, height: 0.026, asym: 0.028 },
          blush: 0.34,
        };
      case "excited":
        return {
          ...base,
          eyes: "sharp",
          lid: 1.04,
          starEyes: true,
          mouth: "openSmile",
          mouthScale: 0.92,
          mouthOpen: 0.85,
          brows: { ang: 0.1, height: 0.048 },
          blush: 0.56,
        };
      case "panic":
        return {
          ...base,
          eyes: "O",
          shockShrink: true,
          gloomShade: true,
          mouth: "wavy",
          mouthScale: 0.94,
          brows: { ang: 0.26, height: 0.056 },
          blush: 0.82,
          sweat: true,
        };
      case "desperation":
      case "resolve":
        // PDF 2: Urgent Determination (Scene 4B — intense wide-awake gaze, tense jaw, slight frown)
        return {
          ...base,
          eyes: "sharp",
          lid: 1.02,
          lowerLid: 0.14,
          mouth: "frown",
          mouthScale: 0.86,
          brows: { ang: -0.24, height: 0.012 },
          blush: 0.14,
          sweat: emotion === "desperation",
        };
      case "defeat":
        return {
          ...base,
          eyes: "sharp",
          lid: 0.54,
          look: [0, -0.3],
          gloomShade: true,
          tears: true,
          mouth: "frown",
          mouthScale: 0.82,
          brows: { ang: 0.24, height: 0.022 },
        };
      case "horror":
        return {
          ...base,
          eyes: "O",
          shockShrink: true,
          paleTerror: true,
          gloomShade: true,
          mouth: "gasp",
          mouthScale: 1.0,
          brows: { ang: 0.3, height: 0.064 },
          sweat: true,
        };
      case "stillness":
        // PDF 3: Unconscious Stillness (Scene 7A — eyes completely closed, slack brow & mouth, lifeless)
        return {
          ...base,
          eyes: "closed",
          paleTerror: true,
          mouth: "slack",
          mouthScale: 0.82,
          brows: { ang: 0.04, height: 0.014 },
        };
      case "tsundere":
        return {
          ...base,
          eyes: "sharp",
          lid: 0.86,
          lowerLid: 0.2,
          look: [-0.64, 0.06],
          mouth: "pout",
          mouthScale: 0.94,
          mouthTilt: 0.06,
          brows: { ang: -0.24, height: 0.026 },
          blush: 1.0,
          angerVein: true,
        };
      case "serious":
        // PDF 1: Analytical Focus (Scene 4B — slightly narrowed periwinkle eyes, knit brows, neutral closed lips)
        return {
          ...base,
          eyes: "sharp",
          lid: 0.7,
          lowerLid: 0.18,
          mouth: "line",
          mouthScale: 0.86,
          brows: { ang: -0.2, height: -0.004 },
          blush: 0.12,
        };
      case "happy":
        return {
          ...base,
          eyes: "arc",
          mouth: "openSmile",
          mouthScale: 0.9,
          mouthOpen: 0.78,
          brows: { ang: 0.08, height: 0.036 },
          blush: 0.64,
        };
      default:
        return {
          ...base,
          eyes: "sharp",
          lid: 0.9,
          mouth: "smile",
          mouthScale: 0.88,
          mouthTilt: -0.02,
          brows: { ang: -0.04, height: 0.024, asym: 0.014 },
          blush: 0.38,
        };
    }
  }

  // --- MAYURI SHIINA (Warm Smile, Startled Fear, Quiet Dread + full suite) ---
  if (id === "mayuri") {
    const base = {
      irisColor: "#3DA5F2",
      eyelash: "cute" as const,
      noseStyle: "cute" as const,
      browWeight: "delicate" as const,
      blink: b,
    };
    switch (emotion) {
      case "smug":
        return {
          ...base,
          eyes: "big",
          lid: 0.9,
          lowerLid: 0.22,
          mouth: "cat",
          mouthScale: 1.0,
          brows: { ang: 0.08, height: 0.032 },
          blush: 0.72,
        };
      case "excited":
        return {
          ...base,
          eyes: "big",
          starEyes: true,
          mouth: "openSmile",
          mouthScale: 0.96,
          mouthOpen: 0.95,
          brows: { ang: 0.14, height: 0.054 },
          blush: 0.86,
        };
      case "panic":
      case "desperation":
        // PDF: Startled Fear (Scene 4A — wide eyes snapped to side, small round gasp)
        return {
          ...base,
          eyes: "O",
          shockShrink: true,
          gloomShade: true,
          look: [0.36, 0.06],
          mouth: "o",
          mouthScale: 0.92,
          mouthOpen: 0.98,
          brows: { ang: 0.28, height: 0.056 },
          blush: 0.42,
          sweat: true,
        };
      case "defeat":
        // PDF: Quiet Dread (Scene 5B — downcast glistening blue eyes staring at pocket watch, inner brows up)
        return {
          ...base,
          eyes: "big",
          lid: 0.74,
          look: [0, -0.36],
          tears: true,
          mouth: "frown",
          mouthScale: 0.78,
          brows: { ang: 0.3, height: 0.034 },
          blush: 0.24,
        };
      case "resolve":
        return {
          ...base,
          eyes: "big",
          lid: 0.92,
          mouth: "line",
          mouthScale: 0.82,
          brows: { ang: -0.14, height: 0.02 },
          blush: 0.36,
        };
      case "horror":
        return {
          ...base,
          eyes: "O",
          shockShrink: true,
          paleTerror: true,
          gloomShade: true,
          mouth: "gasp",
          mouthScale: 1.0,
          brows: { ang: 0.32, height: 0.064 },
          sweat: true,
        };
      case "stillness":
        return {
          ...base,
          eyes: "closed",
          paleTerror: true,
          mouth: "slack",
          mouthScale: 0.76,
          brows: { ang: 0.06, height: 0.018 },
        };
      case "tsundere":
        return {
          ...base,
          eyes: "big",
          look: [0.46, 0.04],
          mouth: "pout",
          mouthScale: 0.86,
          brows: { ang: -0.1, height: 0.026 },
          blush: 0.96,
        };
      case "serious":
        return {
          ...base,
          eyes: "big",
          lid: 0.88,
          mouth: "frown",
          mouthScale: 0.76,
          brows: { ang: 0.12, height: 0.016 },
          blush: 0.38,
        };
      case "happy":
        // PDF: Warm Smile (Scene 3C — soft bright blue eyes curved gently, relaxed high brows, open innocent smile)
        return {
          ...base,
          eyes: "arc",
          mouth: "openSmile",
          mouthScale: 0.92,
          mouthOpen: 0.9,
          brows: { ang: 0.12, height: 0.046 },
          blush: 0.86,
        };
      default:
        return {
          ...base,
          eyes: "big",
          mouth: gesture === "signature" ? "openSmile" : "smile",
          mouthScale: gesture === "signature" ? 0.86 : 0.9,
          mouthOpen: 0.78,
          brows: { ang: 0.1, height: 0.036 },
          blush: 0.74,
        };
    }
  }

  // --- DARU (Focused Typing + full suite) ---
  if (id === "daru") {
    const daruBase = { browWeight: "thick" as const, blink: b };
    switch (emotion) {
      case "smug":
        return {
          ...daruBase,
          eyes: "moon",
          lid: 0.5,
          mouth: "cat",
          mouthScale: 1.1,
          brows: { ang: -0.12, height: 0.018, asym: 0.026 },
        };
      case "excited":
        return {
          ...daruBase,
          eyes: "O",
          mouth: "openSmile",
          mouthScale: 1.02,
          mouthOpen: 0.92,
          brows: { ang: 0.12, height: 0.048 },
          blush: 0.36,
        };
      case "panic":
        return {
          ...daruBase,
          eyes: "O",
          shockShrink: true,
          gloomShade: true,
          mouth: "wavy",
          mouthScale: 1.06,
          brows: { ang: 0.24, height: 0.054 },
          sweat: true,
        };
      case "desperation":
      case "serious":
        // PDF: Focused Typing (Scene 3C — neutral, slightly squinting eyes behind glasses, angled down)
        return {
          ...daruBase,
          eyes: "moon",
          lid: 0.42,
          look: [0, -0.3],
          mouth: "line",
          mouthScale: 0.92,
          brows: { ang: -0.18, height: -0.004 },
          sweat: emotion === "desperation",
        };
      case "defeat":
        return {
          ...daruBase,
          eyes: "moon",
          lid: 0.36,
          gloomShade: true,
          eyeBags: true,
          mouth: "frown",
          mouthScale: 0.9,
          brows: { ang: 0.14, height: -0.008 },
        };
      case "resolve":
        return {
          ...daruBase,
          eyes: "moon",
          lid: 0.44,
          mouth: "line",
          mouthScale: 0.96,
          brows: { ang: -0.24, height: -0.006 },
        };
      case "horror":
        return {
          ...daruBase,
          eyes: "O",
          shockShrink: true,
          paleTerror: true,
          gloomShade: true,
          mouth: "gasp",
          mouthScale: 1.08,
          brows: { ang: 0.28, height: 0.06 },
          sweat: true,
        };
      case "stillness":
        return {
          ...daruBase,
          eyes: "closed",
          mouth: "slack",
          mouthScale: 0.88,
          brows: { ang: 0.04, height: 0.01 },
        };
      case "tsundere":
        return {
          ...daruBase,
          eyes: "moon",
          lid: 0.6,
          look: [-0.45, 0],
          mouth: "wavy",
          mouthScale: 0.88,
          brows: { ang: 0.14, height: 0.026 },
          blush: 0.88,
          sweat: true,
        };
      case "happy":
        return {
          ...daruBase,
          eyes: "arc",
          mouth: "openSmile",
          mouthScale: 0.94,
          mouthOpen: 0.84,
          brows: { ang: 0.08, height: 0.028 },
          blush: 0.35,
        };
      default:
        return {
          ...daruBase,
          eyes: "moon",
          lid: 0.62,
          mouth: "smile",
          mouthScale: 0.98,
          brows: { ang: 0.04, height: 0.016 },
        };
    }
  }

  // --- MR. BRAUN (Yuugo Tennouji) ---
  if (id === "braun") {
    const base = {
      irisColor: "#3A2D26",
      browWeight: "thick" as const,
      noseStyle: "anime" as const,
      blink: b,
    };
    switch (emotion) {
      case "smug":
        return {
          ...base,
          eyes: "sharp",
          lid: 0.56,
          lowerLid: 0.24,
          mouth: "smirk",
          mouthScale: 1.02,
          brows: { ang: -0.22, height: 0.014, asym: 0.032 },
        };
      case "excited":
      case "happy":
        return {
          ...base,
          eyes: "arc",
          mouth: "openSmile",
          mouthScale: 0.98,
          mouthOpen: 0.82,
          brows: { ang: 0.06, height: 0.034 },
        };
      case "panic":
        return {
          ...base,
          eyes: "O",
          shockShrink: true,
          mouth: "grit",
          mouthScale: 1.04,
          brows: { ang: -0.18, height: 0.044 },
          sweat: true,
        };
      case "desperation":
      case "resolve":
        return {
          ...base,
          eyes: "sharp",
          lid: 0.54,
          lowerLid: 0.28,
          gloomShade: true,
          mouth: "grit",
          mouthScale: 1.02,
          mouthOpen: 0.9,
          brows: { ang: -0.34, height: -0.014 },
        };
      case "defeat":
        return {
          ...base,
          eyes: "sharp",
          lid: 0.4,
          gloomShade: true,
          eyeBags: true,
          mouth: "frown",
          mouthScale: 0.96,
          brows: { ang: 0.14, height: -0.01 },
        };
      case "horror":
        return {
          ...base,
          eyes: "O",
          shockShrink: true,
          paleTerror: true,
          gloomShade: true,
          mouth: "gasp",
          mouthScale: 1.08,
          brows: { ang: 0.24, height: 0.056 },
          sweat: true,
        };
      case "stillness":
        return {
          ...base,
          eyes: "closed",
          mouth: "slack",
          mouthScale: 0.9,
          brows: { ang: -0.06, height: 0.004 },
        };
      case "tsundere":
        return {
          ...base,
          eyes: "sharp",
          lid: 0.64,
          look: [0.45, 0],
          mouth: "frown",
          mouthScale: 0.92,
          brows: { ang: -0.24, height: 0.008 },
          angerVein: true,
          blush: 0.42,
        };
      case "serious":
        return {
          ...base,
          eyes: "sharp",
          lid: 0.52,
          lowerLid: 0.22,
          gloomShade: true,
          mouth: "frown",
          mouthScale: 0.96,
          brows: { ang: -0.32, height: -0.014 },
        };
      default:
        // Stern, gruff, no-nonsense landlord gaze under heavy brows
        return {
          ...base,
          eyes: "sharp",
          lid: 0.6,
          lowerLid: 0.2,
          mouth: "frown",
          mouthScale: 0.94,
          brows: { ang: -0.26, height: -0.008 },
        };
    }
  }

  // --- LUKA URUSHIBARA ---
  if (id === "luka") {
    const base = {
      irisColor: "#543B2E",
      eyelash: "elegant" as const,
      noseStyle: "cute" as const,
      browWeight: "delicate" as const,
      blink: b,
    };
    switch (emotion) {
      case "smug":
        return {
          ...base,
          eyes: "big",
          lid: 0.88,
          mouth: "smile",
          mouthScale: 0.9,
          brows: { ang: 0.06, height: 0.03 },
          blush: 0.52,
        };
      case "excited":
        return {
          ...base,
          eyes: "big",
          starEyes: true,
          mouth: "openSmile",
          mouthScale: 0.88,
          mouthOpen: 0.82,
          brows: { ang: 0.14, height: 0.048 },
          blush: 0.72,
        };
      case "happy":
        return {
          ...base,
          eyes: "arc",
          mouth: "openSmile",
          mouthScale: 0.88,
          mouthOpen: 0.78,
          brows: { ang: 0.1, height: 0.038 },
          blush: 0.74,
        };
      case "tsundere":
        return {
          ...base,
          eyes: "big",
          look: [-0.42, -0.08],
          mouth: "pout",
          mouthScale: 0.82,
          brows: { ang: 0.16, height: 0.032 },
          blush: 0.96,
          sweat: true,
        };
      case "panic":
      case "desperation":
        return {
          ...base,
          eyes: "O",
          shockShrink: true,
          mouth: "o",
          mouthScale: 0.88,
          brows: { ang: 0.26, height: 0.052 },
          blush: 0.48,
          sweat: true,
        };
      case "defeat":
        return {
          ...base,
          eyes: "big",
          lid: 0.72,
          look: [0, -0.34],
          tears: true,
          mouth: "frown",
          mouthScale: 0.76,
          brows: { ang: 0.28, height: 0.03 },
          blush: 0.3,
        };
      case "resolve":
      case "serious":
        return {
          ...base,
          eyes: "sharp",
          lid: 0.86,
          mouth: "line",
          mouthScale: 0.82,
          brows: { ang: -0.16, height: 0.014 },
          blush: 0.24,
        };
      case "horror":
        return {
          ...base,
          eyes: "O",
          shockShrink: true,
          paleTerror: true,
          gloomShade: true,
          mouth: "gasp",
          mouthScale: 0.94,
          brows: { ang: 0.3, height: 0.06 },
          sweat: true,
        };
      case "stillness":
        return {
          ...base,
          eyes: "closed",
          paleTerror: true,
          mouth: "slack",
          mouthScale: 0.78,
          brows: { ang: 0.04, height: 0.014 },
        };
      default:
        // Gentle, shy, effortlessly delicate expression
        return {
          ...base,
          eyes: "big",
          lid: 0.92,
          mouth: "smile",
          mouthScale: 0.82,
          brows: { ang: 0.12, height: 0.032 },
          blush: 0.56,
        };
    }
  }

  // --- FARIS NYANNYAN (Rumiho Akiha) ---
  if (id === "faris") {
    const base = {
      irisColor: "#7C64E8",
      eyelash: "cute" as const,
      noseStyle: "cute" as const,
      browWeight: "delicate" as const,
      blink: b,
    };
    switch (emotion) {
      case "smug":
        return {
          ...base,
          eyes: "big",
          lid: 0.84,
          lowerLid: 0.24,
          mouth: "cat",
          mouthScale: 1.06,
          brows: { ang: -0.06, height: 0.034, asym: 0.026 },
          blush: 0.72,
        };
      case "excited":
        return {
          ...base,
          eyes: "big",
          starEyes: true,
          mouth: "openSmile",
          mouthScale: 0.98,
          mouthOpen: 0.96,
          brows: { ang: 0.14, height: 0.056 },
          blush: 0.88,
        };
      case "happy":
        return {
          ...base,
          eyes: "chevron",
          mouth: "cat",
          mouthScale: 1.04,
          brows: { ang: 0.12, height: 0.044 },
          blush: 0.88,
        };
      case "tsundere":
        return {
          ...base,
          eyes: "big",
          look: [0.52, 0.06],
          mouth: "pout",
          mouthScale: 0.9,
          brows: { ang: -0.18, height: 0.028 },
          blush: 0.98,
        };
      case "panic":
      case "desperation":
        return {
          ...base,
          eyes: "O",
          shockShrink: true,
          mouth: "o",
          mouthScale: 0.96,
          brows: { ang: 0.26, height: 0.056 },
          blush: 0.52,
          sweat: true,
        };
      case "defeat":
        return {
          ...base,
          eyes: "big",
          lid: 0.72,
          look: [0, -0.34],
          tears: true,
          mouth: "frown",
          mouthScale: 0.82,
          brows: { ang: 0.28, height: 0.032 },
          blush: 0.28,
        };
      case "resolve":
      case "serious":
        return {
          ...base,
          eyes: "sharp",
          lid: 0.84,
          mouth: "line",
          mouthScale: 0.84,
          brows: { ang: -0.2, height: 0.012 },
          blush: 0.24,
        };
      case "horror":
        return {
          ...base,
          eyes: "O",
          shockShrink: true,
          paleTerror: true,
          gloomShade: true,
          mouth: "gasp",
          mouthScale: 1.02,
          brows: { ang: 0.3, height: 0.064 },
          sweat: true,
        };
      case "stillness":
        return {
          ...base,
          eyes: "closed",
          paleTerror: true,
          mouth: "slack",
          mouthScale: 0.78,
          brows: { ang: 0.04, height: 0.016 },
        };
      default:
        // Playful, mischievous Nyan-nyan cat smile!
        return {
          ...base,
          eyes: "big",
          mouth: "cat",
          mouthScale: 1.02,
          brows: { ang: 0.08, height: 0.036 },
          blush: 0.78,
        };
    }
  }

  // --- MOEKA KIRYU ---
  const moekaBase = {
    irisColor: "#4A3E4C",
    eyelash: "elegant" as const,
    noseStyle: "cute" as const,
    browWeight: "delicate" as const,
    blink: b,
  };
  switch (emotion) {
    case "smug":
      return {
        ...moekaBase,
        eyes: "sharp",
        lid: 0.66,
        mouth: "smirk",
        mouthScale: 0.82,
        brows: { ang: -0.06, height: 0.014 },
      };
    case "excited":
    case "happy":
      return {
        ...moekaBase,
        eyes: "sharp",
        lid: 0.82,
        mouth: "smile",
        mouthScale: 0.8,
        brows: { ang: 0.08, height: 0.026 },
        blush: 0.36,
      };
    case "panic":
    case "desperation":
      return {
        ...moekaBase,
        eyes: "O",
        shockShrink: true,
        gloomShade: true,
        eyeBags: true,
        mouth: "wavy",
        mouthScale: 0.9,
        brows: { ang: 0.26, height: 0.048 },
        sweat: true,
      };
    case "defeat":
      return {
        ...moekaBase,
        eyes: "sharp",
        lid: 0.42,
        look: [0, -0.44],
        gloomShade: true,
        eyeBags: true,
        tears: true,
        mouth: "frown",
        mouthScale: 0.78,
        brows: { ang: 0.22, height: 0.014 },
      };
    case "resolve":
    case "serious":
      return {
        ...moekaBase,
        eyes: "sharp",
        lid: 0.64,
        lowerLid: 0.2,
        gloomShade: true,
        mouth: "line",
        mouthScale: 0.84,
        brows: { ang: -0.22, height: -0.004 },
      };
    case "horror":
      return {
        ...moekaBase,
        eyes: "O",
        shockShrink: true,
        paleTerror: true,
        gloomShade: true,
        mouth: "gasp",
        mouthScale: 0.96,
        brows: { ang: 0.3, height: 0.058 },
        sweat: true,
      };
    case "stillness":
      return {
        ...moekaBase,
        eyes: "closed",
        paleTerror: true,
        mouth: "slack",
        mouthScale: 0.78,
        brows: { ang: 0.04, height: 0.01 },
      };
    case "tsundere":
      return {
        ...moekaBase,
        eyes: "sharp",
        lid: 0.7,
        look: [-0.46, -0.18],
        mouth: "line",
        mouthScale: 0.76,
        brows: { ang: 0.14, height: 0.022 },
        blush: 0.66,
        sweat: true,
      };
    default:
      // Pale, quiet, guarded downward gaze locked onto her glowing flip phone
      return {
        ...moekaBase,
        eyes: "sharp",
        lid: 0.68,
        look: [0, -0.38],
        mouth: "line",
        mouthScale: 0.78,
        brows: { ang: 0.04, height: 0.012 },
      };
  }
}

export interface CastPoseOptions {
  atD: [number, number];
  turn: number;
  gesture: GestureMode;
  emotion: EmotionMode;
  frame: number;
  blink?: number;
  time?: number;
  clothSway?: ChainSway;
}

const BREATH_OFFSETS: Record<CharacterId, number> = {
  okabe: 0,
  kurisu: 1.4,
  mayuri: 2.8,
  daru: 4.2,
  faris: 0.7,
  luka: 2.1,
  moeka: 3.5,
  rounder: 4.9,
  braun: 5.6,
};

/** Pure pose generator with grounded feet, character-specific gestures, belly/head clearance & authentic held props. */
export function buildCastPose(id: CharacterId, opts: CastPoseOptions): Pose3 {
  const { atD, turn, gesture, emotion, frame, blink = 0, time = 0, clothSway } = opts;
  const face = buildCastFace(id, emotion, blink, gesture);
  const wScale = CAST_BY_ID[id].style.width ?? 1;
  const isWide = id === "daru" || id === "braun" || id === "rounder";
  const armClear = id === "daru" ? 0.78 : id === "braun" ? 0.68 : id === "rounder" ? 0.62 : 0.46;
  const breath = Math.sin(time * 2.1 + BREATH_OFFSETS[id]);

  // --- Walk cycle mode ---
  if (gesture === "walk") {
    const stride = id === "mayuri" || id === "faris" ? 0.44 : isWide ? 0.48 : 0.52;
    const width = id === "daru" ? 0.25 : id === "braun" || id === "rounder" ? 0.22 : 0.17;
    const cyc = walkCycle(atD, turn, frame, 1.21, stride, width);
    const sw = cyc.forwardR;
    const armOut = id === "daru" ? 0.8 : Math.max(0.46, 0.48 * wScale);
    const handR = local(cyc.hips, turn, armOut, 0.28 + Math.abs(sw) * 0.08, -0.34 * sw);
    const handL = local(cyc.hips, turn, -armOut, 0.28 + Math.abs(sw) * 0.08, 0.34 * sw);
    const leanZ = id === "okabe" || id === "moeka" ? 0.09 : 0.04;
    const walkProp: Pose3["heldProp"] =
      id === "okabe"
        ? { hand: "R", kind: "flipPhone", yaw: 1.55, pitch: 0.35 + sw * 0.3, tilt: 0.08, closed: true }
        : id === "luka"
          ? { hand: "R", kind: "pager", yaw: 0.3, pitch: 0.2, tilt: 0 }
          : id === "moeka"
            ? { hand: "R", kind: "glowPhone", yaw: 2.3, pitch: -0.55, tilt: 0.08 }
            : id === "rounder"
              ? { hand: "R", kind: "suppressedSmg", yaw: -0.42, pitch: 0.16, tilt: 0 }
              : undefined;
    return {
      hips: cyc.hips,
      turn: turn + cyc.torsoTwist,
      lean: [0, leanZ],
      bend: [0, id === "okabe" || id === "moeka" ? -0.05 : -0.02],
      head: { turn, tilt: 0.035 * sw, pitch: id === "moeka" ? 0.14 : 0 },
      footR: cyc.footR,
      footL: cyc.footL,
      handR,
      handL,
      elbowPoleR: isWide ? [-Math.cos(turn) * 0.95, -0.5, Math.sin(turn) * 0.95] : undefined,
      elbowPoleL: isWide ? [Math.cos(turn) * 0.95, -0.5, -Math.sin(turn) * 0.95] : undefined,
      coat: 0.45 * sw,
      clothSway,
      heldProp: walkProp,
      face,
    };
  }

  // --- Grounded standing base ---
  const hipDrop = gesture === "shock" ? -0.08 : gesture === "laugh" ? 0.02 * Math.abs(Math.sin(time * 7)) : 0;
  const hipsY = 1.21 + hipDrop + 0.008 * breath;
  const hips: V3 = [atD[0], hipsY, atD[1]];
  const stanceW =
    id === "daru"
      ? 0.31
      : id === "braun" || id === "rounder"
        ? 0.25
        : id === "mayuri" || id === "faris" || id === "luka"
          ? 0.16
          : 0.19;
  const shockSpread = gesture === "shock" ? 0.06 : 0;
  const footR = {
    p: [
      atD[0] - Math.cos(turn) * (stanceW + shockSpread) + Math.sin(turn) * 0.05,
      ANKLE_Y,
      atD[1] + Math.sin(turn) * (stanceW + shockSpread) + Math.cos(turn) * 0.05,
    ] as V3,
    heading: turn - 0.14,
    toe: 0,
  };
  const footL = {
    p: [
      atD[0] + Math.cos(turn) * (stanceW + shockSpread) - Math.sin(turn) * 0.04,
      ANKLE_Y,
      atD[1] - Math.sin(turn) * (stanceW + shockSpread) - Math.cos(turn) * 0.04,
    ] as V3,
    heading: turn + 0.16,
    toe: 0,
  };

  const poleOutR: V3 = [-Math.cos(turn) * 0.92, -0.62, Math.sin(turn) * 0.92];
  const poleOutL: V3 = [Math.cos(turn) * 0.92, -0.62, -Math.sin(turn) * 0.92];

  if (gesture === "laugh") {
    const bounce = 0.03 * Math.sin(time * 8.5);
    if (id === "okabe") {
      return {
        hips,
        turn,
        lean: [-0.04, -0.08],
        bend: [0.02, 0.04],
        head: { turn: turn - 0.06, tilt: -0.09 + bounce * 0.6 },
        footR,
        footL,
        handR: local(hips, turn, 0.78, 1.54 + bounce, 0.42),
        handL: local(hips, turn, -0.86, 1.24 - bounce, 0.38),
        handPoseR: "grip",
        handPoseL: "open",
        elbowPoleR: poleOutR,
        elbowPoleL: poleOutL,
        coat: 0.46,
        clothSway,
        heldProp: { hand: "R", kind: "flipPhone", yaw: 1.85, pitch: -0.32, tilt: -0.22 },
        face,
      };
    }
    if (id === "mayuri" || id === "faris") {
      return {
        hips,
        turn,
        lean: [0, -0.03],
        bend: [0, 0.02],
        head: { turn, tilt: 0.09 + bounce * 0.8 },
        footR,
        footL,
        handR: local(hips, turn, 0.72, 1.44 + bounce, 0.32),
        handL: local(hips, turn, -0.72, 1.44 - bounce, 0.32),
        handPoseR: "open",
        handPoseL: "open",
        elbowPoleR: poleOutR,
        elbowPoleL: poleOutL,
        coat: 0.26,
        clothSway,
        face,
      };
    }
    if (id === "kurisu" || id === "luka") {
      return {
        hips,
        turn,
        lean: [0.02, -0.02],
        bend: [0, 0.015],
        head: { turn: turn + 0.06, tilt: 0.08 },
        footR,
        footL,
        handR: local(hips, turn, 0.56, 1.18 + bounce * 0.5, 0.42),
        handL: local(hips, turn, -0.52, 0.46, 0.14),
        elbowPoleR: poleOutR,
        clothSway,
        heldProp: id === "luka" ? { hand: "L", kind: "pager", yaw: -0.4, pitch: -0.1, tilt: 0 } : undefined,
        face,
      };
    }
    if (id === "rounder") {
      return {
        hips,
        turn,
        lean: [0, 0.02],
        bend: [0, 0],
        head: { turn, tilt: 0 },
        footR,
        footL,
        handR: local(hips, turn, 0.56, 0.62, 0.44),
        handL: local(hips, turn, -0.22, 0.64, 0.62),
        elbowPoleR: poleOutR,
        elbowPoleL: poleOutL,
        clothSway,
        heldProp: { hand: "R", kind: "suppressedSmg", yaw: -0.62, pitch: 0.08, tilt: 0.04 },
        face,
      };
    }
    return {
      hips,
      turn,
      lean: [0, -0.06],
      bend: [0, 0.03],
      head: { turn, tilt: -0.08 + bounce * 0.6 },
      footR,
      footL,
      handR: local(hips, turn, armClear + 0.16, 0.92 + bounce, 0.36),
      handL: local(hips, turn, -armClear - 0.16, 0.92 + bounce, 0.36),
      elbowPoleR: poleOutR,
      elbowPoleL: poleOutL,
      clothSway,
      heldProp: id === "moeka" ? { hand: "R", kind: "glowPhone", yaw: 2.35, pitch: -0.6, tilt: 0.06 } : undefined,
      face,
    };
  }

  if (gesture === "point") {
    const reachOut = isWide ? 0.88 : 0.68;
    const reachFwd = isWide ? 0.82 : 0.86;
    return {
      hips,
      turn,
      lean: [-0.04, 0.1],
      bend: [0.02, -0.03],
      head: { turn: turn - 0.06, tilt: -0.03 },
      footR,
      footL,
      handR: local(hips, turn, reachOut, 0.96, reachFwd),
      handL: local(hips, turn, -armClear - 0.12, id === "okabe" ? 0.56 : 0.42, 0.16),
      handPoseR: id === "rounder" ? "grip" : "point",
      handPoseL: "relaxed",
      elbowPoleR: poleOutR,
      elbowPoleL: poleOutL,
      coat: id === "okabe" ? 0.34 : 0.14,
      clothSway,
      heldProp:
        id === "okabe"
          ? { hand: "L", kind: "flipPhone", yaw: -1.4, pitch: 0.22, tilt: 0.12, closed: true }
          : id === "rounder"
            ? { hand: "R", kind: "suppressedSmg", yaw: -0.1, pitch: 0.02, tilt: 0 }
            : id === "moeka"
              ? { hand: "L", kind: "glowPhone", yaw: -2.2, pitch: -0.52, tilt: -0.06 }
              : id === "luka"
                ? { hand: "L", kind: "pager", yaw: -0.4, pitch: -0.15, tilt: 0 }
                : undefined,
      face,
    };
  }

  if (gesture === "think") {
    const chinX = isWide ? 0.54 : 0.36;
    const chinZ = isWide ? 0.68 : 0.54;
    return {
      hips,
      turn,
      lean: [0.03, 0.02],
      bend: [0.01, -0.02],
      head: { turn: turn + 0.08, tilt: id === "mayuri" || id === "faris" ? 0.12 : 0.06, pitch: id === "moeka" ? 0.16 : 0 },
      footR,
      footL,
      handR: local(hips, turn, chinX, 1.2, chinZ),
      handL: local(hips, turn, -armClear - 0.06, id === "okabe" || id === "moeka" ? 0.74 : 0.52, isWide ? 0.36 : 0.38),
      elbowPoleR: poleOutR,
      elbowPoleL: poleOutL,
      coat: 0.08,
      clothSway,
      heldProp:
        id === "okabe"
          ? { hand: "L", kind: "flipPhone", yaw: -2.32, pitch: -0.64, tilt: -0.08 }
          : id === "moeka"
            ? { hand: "L", kind: "glowPhone", yaw: -2.32, pitch: -0.64, tilt: -0.08 }
            : id === "luka"
              ? { hand: "L", kind: "pager", yaw: -0.5, pitch: -0.4, tilt: 0 }
              : id === "rounder"
                ? { hand: "L", kind: "suppressedSmg", yaw: 0.5, pitch: 0.14, tilt: 0 }
                : undefined,
      face,
    };
  }

  if (gesture === "shock") {
    const sx = isWide ? 0.96 : 0.78;
    return {
      hips,
      turn,
      lean: [0, -0.11],
      bend: [0, 0.04],
      head: { turn, tilt: -0.08 },
      footR,
      footL,
      handR: local(hips, turn, sx, 1.48, 0.32),
      handL: local(hips, turn, -sx, 1.48, 0.32),
      handPoseR: id === "okabe" || id === "moeka" ? "grip" : "open",
      handPoseL: "open",
      elbowPoleR: poleOutR,
      elbowPoleL: poleOutL,
      coat: 0.55,
      clothSway,
      heldProp:
        id === "okabe"
          ? { hand: "R", kind: "flipPhone", yaw: 1.65, pitch: -0.25, tilt: -0.28 }
          : id === "moeka"
            ? { hand: "R", kind: "glowPhone", yaw: 1.65, pitch: -0.25, tilt: -0.22 }
            : undefined,
      face,
    };
  }

  // --- Character-specific Signature & Idle poses ---
  if (id === "okabe") {
    if (gesture === "signature") {
      return {
        hips,
        turn,
        lean: [-0.03, 0.07],
        bend: [0.02, -0.055],
        head: { turn: turn - 0.05, tilt: -0.05 },
        footR,
        footL,
        handR: local(hips, turn, 0.48, 1.38, 0.2),
        handL: local(hips, turn, -0.82, 0.94, 0.34),
        elbowPoleR: poleOutR,
        coat: 0.32,
        clothSway,
        heldProp: { hand: "R", kind: "flipPhone", yaw: 1.5, pitch: -0.14, tilt: -0.32 },
        face,
      };
    }
    return {
      hips,
      turn,
      lean: [0.0, 0.07],
      bend: [0.0, -0.055],
      head: { turn, tilt: -0.02 + 0.015 * breath },
      footR,
      footL,
      handR: local(hips, turn, 0.56, 0.62 + 0.02 * breath, 0.34),
      handL: local(hips, turn, -0.48, 0.24, 0.04),
      coat: 0.12,
      clothSway,
      heldProp: { hand: "R", kind: "flipPhone", yaw: 2.38, pitch: -0.68, tilt: 0.1 },
      face,
    };
  }

  if (id === "kurisu") {
    if (gesture === "signature") {
      return {
        hips,
        turn,
        lean: [0.02, -0.01],
        bend: [0.0, 0.01],
        head: { turn: turn + 0.05, tilt: 0.05 },
        footR,
        footL,
        handR: local(hips, turn, 0.64, 0.98, 0.36),
        handL: local(hips, turn, -0.48, 0.44, 0.08),
        elbowPoleR: poleOutR,
        clothSway,
        face,
      };
    }
    return {
      hips,
      turn,
      lean: [0, 0],
      bend: [0, 0],
      head: { turn, tilt: 0.02 + 0.012 * breath },
      footR,
      footL,
      handR: local(hips, turn, 0.48, 0.26 + 0.015 * breath, 0.1),
      handL: local(hips, turn, -0.48, 0.42, 0.08),
      clothSway,
      face,
    };
  }

  if (id === "mayuri") {
    if (gesture === "signature") {
      return {
        hips,
        turn,
        lean: [-0.03, 0.01],
        bend: [-0.02, 0],
        head: { turn, tilt: 0.09 + 0.02 * breath },
        footR,
        footL,
        handR: local(hips, turn, 0.84, 1.44 + 0.03 * breath, 0.28),
        handL: local(hips, turn, -0.5, 0.44, 0.16),
        handPoseR: "open",
        handPoseL: "relaxed",
        elbowPoleR: poleOutR,
        coat: 0.18,
        clothSway,
        face,
      };
    }
    return {
      hips,
      turn,
      lean: [0, 0.01],
      bend: [0, 0],
      head: { turn, tilt: 0.05 + 0.015 * breath },
      footR,
      footL,
      handR: local(hips, turn, 0.46, 0.26 + 0.015 * breath, 0.12),
      handL: local(hips, turn, -0.46, 0.34, 0.14),
      coat: 0.04,
      clothSway,
      face,
    };
  }

  if (id === "daru") {
    if (gesture === "signature") {
      return {
        hips,
        turn,
        lean: [-0.02, 0.02],
        bend: [0, -0.02],
        head: { turn: turn - 0.04, tilt: -0.04 },
        footR,
        footL,
        handR: local(hips, turn, 0.86, 1.46, 0.44),
        handL: local(hips, turn, -0.8, 0.42, 0.14),
        handPoseR: "open",
        handPoseL: "relaxed",
        elbowPoleR: poleOutR,
        elbowPoleL: poleOutL,
        clothSway,
        face,
      };
    }
    return {
      hips,
      turn,
      lean: [0, 0.02],
      bend: [0, -0.015],
      head: { turn, tilt: 0.01 * breath },
      footR,
      footL,
      handR: local(hips, turn, 0.8, 0.24 + 0.015 * breath, 0.16),
      handL: local(hips, turn, -0.8, 0.28, 0.14),
      elbowPoleR: poleOutR,
      elbowPoleL: poleOutL,
      clothSway,
      face,
    };
  }

  if (id === "faris") {
    if (gesture === "signature") {
      // Energetic Akihabara maid "Nyan-nyan!" double cat-paw pose!
      return {
        hips,
        turn,
        lean: [0.04, 0.02],
        bend: [0.02, 0.01],
        head: { turn: turn + 0.06, tilt: 0.11 + 0.025 * breath },
        footR,
        footL,
        handR: local(hips, turn, 0.56, 1.18 + 0.03 * breath, 0.42),
        handL: local(hips, turn, -0.58, 1.06 - 0.02 * breath, 0.4),
        handPoseR: "paw",
        handPoseL: "paw",
        elbowPoleR: poleOutR,
        elbowPoleL: poleOutL,
        coat: 0.2,
        clothSway,
        face,
      };
    }
    return {
      hips,
      turn,
      lean: [0, 0.01],
      bend: [0, 0],
      head: { turn, tilt: 0.07 + 0.018 * breath },
      footR,
      footL,
      handR: local(hips, turn, 0.48, 0.46 + 0.02 * breath, 0.18),
      handL: local(hips, turn, -0.48, 0.42, 0.16),
      coat: 0.08,
      clothSway,
      face,
    };
  }

  if (id === "luka") {
    if (gesture === "signature") {
      // Graceful shrine maiden pose holding vintage pager gently forward
      return {
        hips,
        turn,
        lean: [0, 0.02],
        bend: [0, 0],
        head: { turn: turn + 0.04, tilt: 0.06 + 0.012 * breath },
        footR,
        footL,
        handR: local(hips, turn, 0.34, 0.72 + 0.015 * breath, 0.46),
        handL: local(hips, turn, -0.44, 0.52, 0.24),
        elbowPoleR: poleOutR,
        elbowPoleL: poleOutL,
        coat: 0.06,
        clothSway,
        heldProp: { hand: "R", kind: "pager", yaw: 0.35, pitch: -0.35, tilt: 0.08 },
        face,
      };
    }
    return {
      hips,
      turn,
      lean: [0, 0],
      bend: [0, 0],
      head: { turn, tilt: 0.04 + 0.01 * breath },
      footR,
      footL,
      handR: local(hips, turn, 0.42, 0.38 + 0.012 * breath, 0.22),
      handL: local(hips, turn, -0.44, 0.36, 0.18),
      coat: 0.03,
      clothSway,
      heldProp: { hand: "R", kind: "pager", yaw: 0.25, pitch: -0.18, tilt: 0 },
      face,
    };
  }

  if (id === "moeka") {
    // Hunched slightly inward over her glowing flip phone held tightly in both hands
    if (gesture === "signature") {
      return {
        hips,
        turn,
        lean: [0, 0.09],
        bend: [0, -0.06],
        head: { turn, pitch: 0.22, tilt: -0.02 + 0.01 * breath },
        footR,
        footL,
        handR: local(hips, turn, 0.22, 0.74 + 0.01 * breath, 0.58),
        handL: local(hips, turn, -0.22, 0.74 + 0.01 * breath, 0.56),
        elbowPoleR: poleOutR,
        elbowPoleL: poleOutL,
        coat: 0.06,
        clothSway,
        heldProp: { hand: "R", kind: "glowPhone", yaw: 2.55, pitch: -0.74, tilt: 0.06 },
        face,
      };
    }
    return {
      hips,
      turn,
      lean: [0, 0.07],
      bend: [0, -0.045],
      head: { turn, pitch: 0.18, tilt: 0.01 * breath },
      footR,
      footL,
      handR: local(hips, turn, 0.26, 0.68 + 0.01 * breath, 0.52),
      handL: local(hips, turn, -0.32, 0.64, 0.46),
      elbowPoleR: poleOutR,
      elbowPoleL: poleOutL,
      coat: 0.04,
      clothSway,
      heldProp: { hand: "R", kind: "glowPhone", yaw: 2.48, pitch: -0.68, tilt: 0.06 },
      face,
    };
  }

  if (id === "rounder") {
    // Cold tactical ready stance holding compact suppressed SMG across chest
    if (gesture === "signature") {
      return {
        hips,
        turn,
        lean: [0, 0.05],
        bend: [0, -0.02],
        head: { turn, tilt: 0 },
        footR,
        footL,
        handR: local(hips, turn, 0.52, 0.64 + 0.01 * breath, 0.44),
        handL: local(hips, turn, -0.16, 0.68 + 0.01 * breath, 0.68),
        elbowPoleR: poleOutR,
        elbowPoleL: poleOutL,
        clothSway,
        heldProp: { hand: "R", kind: "suppressedSmg", yaw: -0.72, pitch: 0.06, tilt: 0.04 },
        face,
      };
    }
    return {
      hips,
      turn,
      lean: [0, 0.02],
      bend: [0, 0],
      head: { turn, tilt: 0 },
      footR,
      footL,
      handR: local(hips, turn, 0.6, 0.46 + 0.01 * breath, 0.34),
      handL: local(hips, turn, -0.56, 0.44, 0.26),
      elbowPoleR: poleOutR,
      elbowPoleL: poleOutL,
      clothSway,
      heldProp: { hand: "R", kind: "suppressedSmg", yaw: -0.58, pitch: 0.32, tilt: 0 },
      face,
    };
  }

  // Mr. Braun (Yuugo Tennouji) — broad, towering, stern hands-on-hips / gruff landlord stance
  if (gesture === "signature") {
    return {
      hips,
      turn,
      lean: [0, -0.03],
      bend: [0, 0.02],
      head: { turn: turn - 0.04, tilt: -0.03 },
      footR,
      footL,
      handR: local(hips, turn, 0.72, 0.56 + 0.015 * breath, 0.26),
      handL: local(hips, turn, -0.72, 0.56 + 0.015 * breath, 0.26),
      elbowPoleR: poleOutR,
      elbowPoleL: poleOutL,
      clothSway,
      face,
    };
  }
  return {
    hips,
    turn,
    lean: [0, -0.02],
    bend: [0, 0.01],
    head: { turn, tilt: -0.01 + 0.01 * breath },
    footR,
    footL,
    handR: local(hips, turn, 0.7, 0.28 + 0.015 * breath, 0.16),
    handL: local(hips, turn, -0.7, 0.28 + 0.015 * breath, 0.16),
    elbowPoleR: poleOutR,
    elbowPoleL: poleOutL,
    clothSway,
    face,
  };
}

/** Approximate standing height in metres from sole (y=0) to top of head (excluding tall hats). */
export function estimatedHeightMeters(member: CastMember): number {
  const standD = 1.21 + DIM.chin + 0.455 + DIM.headR * DIM.headH;
  return standD * D_SCALE * (member.style.size ?? 1);
}

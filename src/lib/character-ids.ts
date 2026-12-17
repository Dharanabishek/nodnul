/**
 * Canonical SVG element IDs for the NodNul 2D character and scene artboards.
 * Kept in one place so animation code, tests, and the dev preview stay in sync.
 */

export const CHARACTER_ROOT_ID = "nod" as const;

export const CHARACTER_PART_IDS = {
  root: CHARACTER_ROOT_ID,
  head: "nod-head",
  body: "nod-body",
  armLeft: "nod-arm-left",
  armRight: "nod-arm-right",
  legLeft: "nod-leg-left",
  legRight: "nod-leg-right",
  eyeLeft: "nod-eye-left",
  eyeRight: "nod-eye-right",
  mouth: "nod-mouth",
  handLeft: "nod-hand-left",
  handRight: "nod-hand-right",
  shoeLeft: "nod-shoe-left",
  shoeRight: "nod-shoe-right",
} as const;

export const CHARACTER_LIMB_IDS = [
  CHARACTER_PART_IDS.armLeft,
  CHARACTER_PART_IDS.armRight,
  CHARACTER_PART_IDS.legLeft,
  CHARACTER_PART_IDS.legRight,
] as const;

export type CharacterLimbId = (typeof CHARACTER_LIMB_IDS)[number];

export const CHARACTER_POSE_IDS = {
  wave: "nod-pose-wave",
  point: "nod-pose-point",
  knock: "nod-pose-knock",
  toolbox: "nod-pose-toolbox",
  card: "nod-pose-card",
  read: "nod-pose-read",
} as const;

export type CharacterPoseId =
  (typeof CHARACTER_POSE_IDS)[keyof typeof CHARACTER_POSE_IDS];

export const CHARACTER_POSE_LIST: readonly {
  id: CharacterPoseId;
  label: string;
  replacesArmRight: boolean;
}[] = [
  { id: CHARACTER_POSE_IDS.wave, label: "Wave", replacesArmRight: true },
  { id: CHARACTER_POSE_IDS.point, label: "Point", replacesArmRight: true },
  { id: CHARACTER_POSE_IDS.knock, label: "Knock", replacesArmRight: true },
  { id: CHARACTER_POSE_IDS.toolbox, label: "Toolbox", replacesArmRight: true },
  { id: CHARACTER_POSE_IDS.card, label: "Card", replacesArmRight: true },
  { id: CHARACTER_POSE_IDS.read, label: "Read", replacesArmRight: true },
] as const;

export const CHARACTER_REQUIRED_IDS: readonly string[] = [
  ...Object.values(CHARACTER_PART_IDS),
  ...Object.values(CHARACTER_POSE_IDS),
];

export const SCENE_IDS = {
  hello: "scene-hello",
  crams: "scene-crams",
  reache: "scene-reache",
  services: "scene-services",
  contact: "scene-contact",
} as const;

export type SceneId = (typeof SCENE_IDS)[keyof typeof SCENE_IDS];

export const SCENE_FILES: readonly {
  id: SceneId;
  label: string;
  path: string;
}[] = [
  { id: SCENE_IDS.hello, label: "Hello", path: "/art/scene-hello.svg" },
  { id: SCENE_IDS.crams, label: "CRAMS", path: "/art/scene-crams.svg" },
  { id: SCENE_IDS.reache, label: "Reache", path: "/art/scene-reache.svg" },
  { id: SCENE_IDS.services, label: "Services", path: "/art/scene-services.svg" },
  { id: SCENE_IDS.contact, label: "Contact", path: "/art/scene-contact.svg" },
] as const;

export const CHARACTER_FILE = "/art/nod-character.svg" as const;

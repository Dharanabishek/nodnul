import {
  CHARACTER_POSE_IDS,
  SCENE_IDS,
  type CharacterPoseId,
  type SceneId,
} from "@/lib/character-ids";

export interface SceneWaypoint {
  sceneId: SceneId;
  pose: CharacterPoseId;
  /** Horizontal position as percentage of viewport width (0-100). */
  xVw: number;
  /** Vertical position as percentage of viewport height (0-100). */
  yVh: number;
  /** Character scale multiplier at this scene. */
  scale: number;
  /** Horizontal facing direction: 1 = right/forward, -1 = left. */
  facing: 1 | -1;
}

/**
 * Editable waypoint config for Nod across the five Home page scenes.
 * TODO: Fine-tune xVw, yVh, scale, or facing if Home section layouts change.
 */
export const CHARACTER_WAYPOINTS: readonly SceneWaypoint[] = [
  {
    sceneId: SCENE_IDS.hello,
    pose: CHARACTER_POSE_IDS.wave,
    xVw: 68,
    yVh: 26,
    scale: 1,
    facing: 1,
  },
  {
    sceneId: SCENE_IDS.crams,
    pose: CHARACTER_POSE_IDS.point,
    xVw: 58,
    yVh: 30,
    scale: 0.94,
    facing: -1,
  },
  {
    sceneId: SCENE_IDS.reache,
    pose: CHARACTER_POSE_IDS.knock,
    xVw: 70,
    yVh: 26,
    scale: 1,
    facing: 1,
  },
  {
    sceneId: SCENE_IDS.services,
    pose: CHARACTER_POSE_IDS.toolbox,
    xVw: 60,
    yVh: 32,
    scale: 0.96,
    facing: -1,
  },
  {
    sceneId: SCENE_IDS.contact,
    pose: CHARACTER_POSE_IDS.card,
    xVw: 68,
    yVh: 28,
    scale: 1.02,
    facing: 1,
  },
] as const;

/**
 * Compact mobile waypoints (<768px) where Nod slides & fades without a walk cycle.
 */
export const MOBILE_WAYPOINTS: readonly Pick<
  SceneWaypoint,
  "sceneId" | "pose" | "xVw" | "yVh" | "scale"
>[] = [
  { sceneId: SCENE_IDS.hello, pose: CHARACTER_POSE_IDS.wave, xVw: 58, yVh: 58, scale: 0.62 },
  { sceneId: SCENE_IDS.crams, pose: CHARACTER_POSE_IDS.point, xVw: 52, yVh: 58, scale: 0.62 },
  { sceneId: SCENE_IDS.reache, pose: CHARACTER_POSE_IDS.knock, xVw: 55, yVh: 58, scale: 0.62 },
  { sceneId: SCENE_IDS.services, pose: CHARACTER_POSE_IDS.toolbox, xVw: 58, yVh: 58, scale: 0.62 },
  { sceneId: SCENE_IDS.contact, pose: CHARACTER_POSE_IDS.card, xVw: 56, yVh: 58, scale: 0.62 },
] as const;

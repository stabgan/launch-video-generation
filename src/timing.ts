export const TOTAL_FRAMES = 1800;
export const FPS = 30;
export const SCENES: Array<{ id: string; startFrame: number; endFrame: number }> = [
  {
    "id": "hook",
    "startFrame": 0,
    "endFrame": 196
  },
  {
    "id": "capabilities",
    "startFrame": 196,
    "endFrame": 567
  },
  {
    "id": "workflow",
    "startFrame": 567,
    "endFrame": 786
  },
  {
    "id": "performance",
    "startFrame": 786,
    "endFrame": 1038
  },
  {
    "id": "security",
    "startFrame": 1038,
    "endFrame": 1276
  },
  {
    "id": "traction",
    "startFrame": 1276,
    "endFrame": 1537
  },
  {
    "id": "outro",
    "startFrame": 1537,
    "endFrame": 1800
  }
];

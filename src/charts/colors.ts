import { PERGB } from 'proessentials-react';

export const BACKGROUND = PERGB(255, 17, 24, 32);
export const TEXT = PERGB(255, 220, 226, 232);
export const GRID = PERGB(255, 130, 144, 158);
export const MARKER = PERGB(255, 255, 45, 120);
export const PLANE = PERGB(70, 255, 255, 255);

/** Names in the ContourColorSet enum. */
export const PALETTES = {
  BlueCyanGreenYellowBrownWhite: 'Terrain',
  BlueGreenYellowRed: 'Blue to red',
  VioletBlueGreenYellowOrangeRed: 'Rainbow',
} as const;

export type Palette = keyof typeof PALETTES;

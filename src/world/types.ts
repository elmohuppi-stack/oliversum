import type { Dir } from './noise';

export type RGB = [number, number, number];

export interface Atmosphere {
  /** rim colour seen from space and at sunset */
  color: number;
  sunset: number;
  /** radius of the visible shell, as a multiple of the planet radius */
  scale: number;
  /** air density falls off with exp(-altitude / scaleHeight) */
  scaleHeight: number;
  /** above this altitude (over sea level) there is no air at all */
  top: number;
  /** linear drag at sea level, 1/s */
  drag: number;
}

/** A planet as data. Mesh and collision are both built from `height`. */
export interface PlanetDef {
  id: string;
  name: string;
  kind: string;
  radius: number;
  /** surface gravity, m/s² */
  g: number;
  /** gravitational parameter, m³/s² */
  gm: number;
  /** height of the sea surface over the base radius, null without sea */
  seaLevel: number | null;
  atmosphere: Atmosphere | null;
  /** landing pad: unit direction, terrain height there, collision radius and top of the pad slab */
  pad: Dir;
  padHeight: number;
  padRadius: number;
  padTop: number;
  /** terrain height over the base radius in the unit direction d */
  height(d: Dir): number;
  /** surface colour, linear 0..1 sRGB components */
  color(d: Dir, h: number, slope: number): RGB;
  /** forest density, about -1..1 */
  forest(d: Dir): number;
}

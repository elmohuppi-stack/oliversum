// The gloss setting: metal and water are matte while it is off, and shine again when it is on.
import { MeshPhysicalMaterial, MeshStandardMaterial } from 'three';
import { beforeEach, describe, expect, it } from 'vitest';
import { glossOn, glossy, setGloss } from './gloss';

describe('gloss on metal and water', () => {
  beforeEach(() => setGloss(true));

  it('dims a material that shines and brings its own values back', () => {
    const metal = glossy(new MeshStandardMaterial({ roughness: 0.55, metalness: 0.35 }));
    const glass = glossy(new MeshPhysicalMaterial({ roughness: 0.15, metalness: 0.2, clearcoat: 0.6 }));
    setGloss(false);
    expect(glossOn()).toBe(false);
    expect(metal.roughness).toBe(1);
    expect(metal.metalness).toBe(0);
    expect(glass.roughness).toBe(1);
    expect(glass.metalness).toBe(0);
    expect(glass.clearcoat).toBe(0);
    setGloss(true);
    expect(metal.roughness).toBe(0.55);
    expect(metal.metalness).toBe(0.35);
    expect(glass.roughness).toBe(0.15);
    expect(glass.metalness).toBe(0.2);
    expect(glass.clearcoat).toBe(0.6);
  });

  it('a material made while it is off starts matte and keeps its values for later (a second ship)', () => {
    setGloss(false);
    const water = glossy(new MeshStandardMaterial({ roughness: 0.12, metalness: 0.05 }));
    expect(water.roughness).toBe(1);
    expect(water.metalness).toBe(0);
    setGloss(true);
    expect(water.roughness).toBe(0.12);
    expect(water.metalness).toBe(0.05);
  });

  it('leaves materials that never were marked alone', () => {
    const rock = new MeshStandardMaterial({ roughness: 0.88, metalness: 0 });
    setGloss(false);
    expect(rock.roughness).toBe(0.88);
    setGloss(true);
  });
});

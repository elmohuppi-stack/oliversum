// Wie viele Kacheln werden gezeichnet? Ein Maß, das nicht schwankt (keine Bildzeiten, kein Browser): Kamera 120 m über
// dem Boden, Blick waagerecht, Kamera des Spiels (60° senkrecht, 16:9). Gezählt wird, was die Kamera zeichnen würde:
// das Mesh ist sichtbar, liegt nicht hinter dem Horizont (Terrain.cullHorizon) und im Blickfeld.
import { writeFileSync } from 'node:fs';
import { Frustum, Line3, Matrix4, PerspectiveCamera, Vector3, type Mesh } from 'three';
import { describe, expect, it } from 'vitest';
import { standardSystem, type PlanetSize } from '../systems/standard';
import { Terrain } from './terrain';

function count(size: PlanetSize, altitude = 120) {
  const p = standardSystem(size).bodies.find((b) => b.def.id === 'home')!.def;
  const dir = new Vector3(p.pad.x, p.pad.y, p.pad.z).normalize();
  const cam = dir.clone().multiplyScalar(p.radius + p.height(dir) + altitude);
  const t = new Terrain(p);
  t.prebuild(cam);
  t.update(cam, 0);
  const up = cam.clone().normalize(), fwd = new Vector3(0, 1, 0).cross(up).normalize();
  const camera = new PerspectiveCamera(60, 16 / 9, 0.1, 1e9);
  camera.position.copy(cam);
  camera.up.copy(up);
  camera.lookAt(cam.clone().add(fwd));
  camera.updateMatrixWorld();
  const frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  let seen = 0, drawn = 0, triangles = 0;
  for (const m of t.group.children as Mesh[]) {
    if (!m.visible) continue;
    seen++;
    const bs = m.geometry.boundingSphere!.clone();
    bs.center.add(m.position);
    if (!camera.layers.test(m.layers) || !frustum.intersectsSphere(bs)) continue;
    drawn++;
    triangles += m.geometry.index!.count / 3;
  }
  return { seen, drawn, triangles, stats: t.stats() };
}

describe('gezeichnete Kacheln bei 120 m Höhe', { timeout: 300000 }, () => {
  const a = count('kopernikus'), b = count('welt2');

  it('nennt die Zahlen (zum Nachlesen im Fehlerfall)', () => {
    // LOD_LOG=<datei> npx vitest run src/world/lod.test.ts schreibt die Zahlen in die Datei
    if (process.env.LOD_LOG) writeFileSync(process.env.LOD_LOG, JSON.stringify({ kopernikus: a, welt2: b }, null, 1));
    expect(a.drawn).toBeGreaterThan(20);
    expect(b.drawn).toBeGreaterThan(20);
  });

  it('hinter dem Horizont wird nichts gezeichnet', () => {
    // die Meshes bleiben (das LOD sieht sie weiter), gezeichnet werden nur die davor
    expect(b.stats.drawn).toBeLessThan(b.stats.visible);
    expect(a.stats.drawn).toBeLessThan(a.stats.visible);
  });

  it('auf Welt 2 werden nicht mehr Kacheln gezeichnet als auf Kopernikus (Faktor 1,5)', () => {
    expect(b.drawn).toBeLessThanOrEqual(a.drawn * 1.5);
  });

  it('verbirgt keine Kachel, von der ein Punkt über den Horizont zu sehen ist', () => {
    for (const [size, altitude] of [['kopernikus', 120], ['welt2', 120], ['welt2', 8000]] as [PlanetSize, number][]) {
      const p = standardSystem(size).bodies.find((b) => b.def.id === 'home')!.def;
      const dir = new Vector3(p.pad.x, p.pad.y, p.pad.z).normalize();
      const cam = dir.clone().multiplyScalar(p.radius + p.height(dir) + altitude);
      const t = new Terrain(p);
      t.prebuild(cam);
      t.update(cam, 0);
      const ro = p.radius + (p.seaLevel ?? 0);
      const line = new Line3(), closest = new Vector3(), v = new Vector3();
      let hidden = 0, wrong = 0;
      for (const m of t.group.children as Mesh[]) {
        if (!m.visible || m.layers.mask === 1) continue;
        hidden++;
        const pos = m.geometry.attributes.position;
        for (let i = 0; i < pos.count; i += 7) {
          v.fromBufferAttribute(pos, i).add(m.position);
          if (v.length() <= ro) continue; // under the sea: never seen
          line.set(cam, v);
          line.closestPointToPoint(new Vector3(0, 0, 0), true, closest);
          if (closest.length() > ro) wrong++; // the line of sight clears the sea: it is seen
        }
      }
      expect(hidden, `${size} ${altitude}`).toBeGreaterThan(0);
      expect(wrong, `${size} ${altitude}`).toBe(0);
    }
  });
});

// Probe „ehrliche Luft“ (Roadmap 2.2, 26.12.2026), nur im Entwicklungsserver: die Flügel wirken wie heute (abgestimmt auf
// eine dichtere Luft, rund 2 m² beim Falken) oder mit ihrer eigentlichen Fläche (rund 24 m²). Verschwindet mit der
// Entscheidung des Spielers.
import { RHO_DESIGN } from '../physics/sound';
import type { PlanetDef } from '../world/types';

/** setzt die Luft, für die die Flügel gebaut sind; wirkt ab dem nächsten Physikschritt. Gibt zurück, was nun gilt */
export function setHonestAir(p: PlanetDef, tuned: number, honest: boolean): string {
  p.atmosphere!.design = honest ? RHO_DESIGN : tuned;
  return honest ? 'ehrlich' : 'wie heute';
}

/** Knopf oben in der Mitte zum Umschalten; nur am Boden, weil die Luftkraft sich mit einem Schlag verzwölffacht */
export function airProbe(p: PlanetDef, start: string | null, onGround: () => boolean, say: (text: string, warn?: boolean) => void) {
  const tuned = p.atmosphere?.design;
  if (!tuned) return;
  let honest = start === 'echt';
  const button = document.createElement('button');
  button.id = 'airProbe';
  button.style.cssText = 'position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:25;font:13px monospace;padding:4px 12px;' +
    'color:#cfefff;background:rgba(2,10,18,.85);border:1px solid #ffcc4d;cursor:pointer';
  const show = () => (button.textContent = `Luft: ${setHonestAir(p, tuned, honest)}`);
  button.addEventListener('click', () => {
    button.blur();
    if (!onGround()) return say('Luft umschalten geht nur am Boden', true);
    honest = !honest;
    show();
  });
  show();
  document.body.append(button);
}

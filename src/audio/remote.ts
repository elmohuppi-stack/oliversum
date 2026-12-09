// Sound from other craft (8.12.2026, plan 13.11): a ship a kilometre away is heard softly and late, and the air
// takes the high frequencies first. Until now only the boom of another ship arrived, and crashes only within
// 2 km and without any travel time. Pure: no Web Audio in here, so falloff, travel time and dulling are testable.
export interface RemoteSound {
  /** 0..1, how loud it arrives (the distance is already in it) */
  gain: number;
  /** seconds it is on the way; for continuous noise only the attenuatation counts, for events the delay too */
  delay: number;
  /** 0..1, how dull it has become (1: only the deep frequencies arrive) */
  muffle: number;
}

/** beyond this distance nothing of another craft arrives: the heavy air swallows it */
export const EARSHOT = 4000;

/**
 * How a sound of another craft arrives at the listener. distance in metres, c the speed of sound there in m/s
 * (0: no air, nothing carries), loudness 0..1 the source's own level.
 */
export function remoteAt(distance: number, c: number, loudness = 1): RemoteSound {
  if (!(c > 0) || distance > EARSHOT) return { gain: 0, delay: 0, muffle: 1 };
  const d = Math.max(0, distance);
  // a slow falloff, so a craft a few hundred metres away still sounds like a craft
  const gain = Math.max(0, Math.min(1, loudness)) / (1 + d / 250);
  return { gain, delay: d / c, muffle: Math.min(1, d / 1500) };
}

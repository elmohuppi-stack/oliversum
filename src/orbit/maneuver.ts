// Maneuver nodes, after KSP: a planned burn at a point of the future path. A node keeps the velocity
// the ship should have right after the burn (in the frame of the body it is in then). What is left to
// burn is always that velocity minus the one the ship would have there now: burn early, or half, and the
// rest shrinks by itself; burn too much and it points back. The burn is given along the orbit at the
// node: prograde (along the velocity), normal (across the orbit plane) and radial (outwards, in the
// plane). Several nodes in a row each plan on the path after the one before. Pure: no DOM, no WebGL.
import { Vector3 } from 'three';
import type { Body, StarSystem } from '../systems/standard';
import { propagate } from './kepler';
import { predict, type Approach, type Moving, type Prediction } from './predict';

export interface ManeuverNode {
  /** game time of the burn (its middle) */
  t: number;
  /** the body the node's velocity is relative to */
  body: Body;
  /** velocity right after the burn, relative to body */
  vPost: Vector3;
  /** the burn as last set: x prograde, y normal, z radial out, m/s */
  dv: Vector3;
  /** new or moved along the path: the next plan sets vPost from dv at the new place */
  retime?: boolean;
}

export interface NodeInfo {
  node: ManeuverNode;
  /** where the ship is at the node, before the burn, relative to body */
  body: Body;
  pos: Vector3;
  vel: Vector3;
  /** unit directions at the node */
  pro: Vector3;
  nor: Vector3;
  rad: Vector3;
  /** what is left to burn, world (body) frame and as prograde/normal/radial */
  burn: Vector3;
  dv: Vector3;
}

export interface Plan {
  /** the path in pieces: up to the first node, from there to the next, …, after the last */
  legs: Prediction[];
  /** for each node that the path reaches, in order */
  nodes: NodeInfo[];
  approach: Approach | null;
}

/** prograde, normal, radial-out at a position and velocity */
export function nodeFrame(pos: Vector3, vel: Vector3, pro: Vector3, nor: Vector3, rad: Vector3) {
  pro.copy(vel).normalize();
  nor.crossVectors(pos, vel);
  if (nor.lengthSq() < 1e-12) nor.set(0, 1, 0).addScaledVector(pro, -pro.y);
  nor.normalize();
  rad.crossVectors(pro, nor).normalize();
}

/** sets the burn of a node (prograde, normal, radial) on the path as it is at the node */
export function setBurn(node: ManeuverNode, info: Pick<NodeInfo, 'body' | 'vel' | 'pro' | 'nor' | 'rad'>, dv: Vector3) {
  node.dv.copy(dv);
  node.body = info.body;
  node.vPost.copy(info.vel).addScaledVector(info.pro, dv.x).addScaledVector(info.nor, dv.y).addScaledVector(info.rad, dv.z);
}

function info(node: ManeuverNode, body: Body, pos: Vector3, vel: Vector3): NodeInfo {
  const i: NodeInfo = { node, body, pos, vel, pro: new Vector3(), nor: new Vector3(), rad: new Vector3(), burn: new Vector3(), dv: new Vector3() };
  nodeFrame(pos, vel, i.pro, i.nor, i.rad);
  // the path brought the node into another body's sphere: keep the burn, in the new frame
  if (node.body !== body || node.retime) setBurn(node, i, node.dv);
  node.retime = false;
  i.burn.copy(node.vPost).sub(vel);
  i.dv.set(i.burn.dot(i.pro), i.burn.dot(i.nor), i.burn.dot(i.rad));
  return i;
}

/**
 * The path from the ship (pos, vel relative to body at time t) with the nodes carried out. Nodes
 * already behind the ship (a burn going on past its middle) do not change the path: it is flown from
 * where the ship is; they are measured by going back along the orbit.
 */
export function plan(sys: StarSystem, body: Body, pos: Vector3, vel: Vector3, t: number, target: Moving | null, nodes: ManeuverNode[]): Plan {
  const legs: Prediction[] = [], out: NodeInfo[] = [];
  let b = body, time = t;
  const r = pos.clone(), v = vel.clone();
  for (const node of nodes) {
    if (node.t <= time) {
      if (out.length || node.body !== b) continue;
      const pr = new Vector3(), pv = new Vector3();
      propagate(b.def.gm, r, v, node.t - time, pr, pv);
      out.push(info(node, b, pr, pv));
      continue;
    }
    const leg = predict(sys, b, r, v, time, target, { until: node.t, maxPoints: 600, maxSegments: 4 });
    legs.push(leg);
    if (!leg.final) break;
    const f = leg.final;
    const i = info(node, f.body, f.pos, f.vel);
    out.push(i);
    b = f.body;
    time = f.t;
    r.copy(f.pos);
    v.copy(node.vPost);
  }
  if (out.length === nodes.length) legs.push(predict(sys, b, r, v, time, target));
  let approach: Approach | null = null;
  for (const l of legs) if (l.approach && (!approach || l.approach.dist < approach.dist)) approach = l.approach;
  return { legs, nodes: out, approach };
}

/**
 * What is left to burn for a node now: its velocity after the burn minus the velocity the ship would
 * have at the node's time on its present orbit (curBody frame). Null if the node is around another body.
 */
export function burnLeft(node: ManeuverNode, body: Body, pos: Vector3, vel: Vector3, t: number, out: Vector3): Vector3 | null {
  if (node.body !== body) return null;
  const pr = new Vector3(), pv = new Vector3();
  propagate(body.def.gm, pos, vel, node.t - t, pr, pv);
  return out.copy(node.vPost).sub(pv);
}

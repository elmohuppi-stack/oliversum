// Puts a far look's cube maps on the graphics card a slice at a time, a little each frame. three.js would
// upload a whole cube map at its first draw: for 1024² that is 24 MB through the browser's GPU process in
// one go, a stall of about 0.15 s each. Here the texture is made directly in WebGL and filled in slices
// of about a megabyte; the CubeTexture three draws with is never uploaded by three itself (its version
// stays 0), it only binds the WebGL texture set into its properties.
import { CubeTexture, type WebGLRenderer } from 'three';
import type { FarMaps } from './bakePool';

/** bytes per frame: about a millisecond or two of copying */
const SLICE = 1 << 20;

interface Job {
  gl: WebGL2RenderingContext;
  tex: WebGLTexture;
  faces: Uint8Array[];
  res: number;
  /** next face, and next row in it */
  f: number;
  y: number;
  out: CubeTexture;
}

export interface FarUpload {
  /** the maps to draw with once done */
  maps: FarMaps;
  /** uploads up to about budget bytes; returns the bytes used, 0 when all is up */
  step(budget?: number): number;
}

function start(renderer: WebGLRenderer, faces: Uint8Array[], res: number): Job {
  const gl = renderer.getContext() as WebGL2RenderingContext;
  const tex = gl.createTexture()!;
  renderer.state.activeTexture(undefined as unknown as number);
  renderer.state.bindTexture(gl.TEXTURE_CUBE_MAP, tex);
  const levels = Math.floor(Math.log2(res)) + 1;
  gl.texStorage2D(gl.TEXTURE_CUBE_MAP, levels, gl.RGBA8, res, res);
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  // sharper at a grazing view (flying low towards the horizon). Only values three already asked for: a
  // gl.getParameter here waits for the graphics card to finish all it has queued, a stall of 0.2 s
  const aniso = renderer.extensions.has('EXT_texture_filter_anisotropic') ? (renderer.extensions.get('EXT_texture_filter_anisotropic') as EXT_texture_filter_anisotropic) : null;
  if (aniso) gl.texParameterf(gl.TEXTURE_CUBE_MAP, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, renderer.capabilities.getMaxAnisotropy()));
  const out = new CubeTexture();
  const props = renderer.properties.get(out) as { __webglTexture?: WebGLTexture };
  props.__webglTexture = tex;
  out.addEventListener('dispose', () => gl.deleteTexture(tex));
  return { gl, tex, faces, res, f: 0, y: 0, out };
}

/** one slice; returns the bytes sent, 0 when the map is complete (and its mipmaps made) */
function slice(renderer: WebGLRenderer, j: Job, budget: number): number {
  if (j.f >= 6) return 0;
  const { gl, res } = j, st = renderer.state;
  st.activeTexture(undefined as unknown as number);
  st.bindTexture(gl.TEXTURE_CUBE_MAP, j.tex);
  st.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
  st.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false as unknown as number);
  st.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false as unknown as number);
  st.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  st.pixelStorei(gl.UNPACK_ROW_LENGTH, 0);
  st.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0);
  st.pixelStorei(gl.UNPACK_SKIP_ROWS, 0);
  const rows = Math.max(1, Math.min(res - j.y, Math.floor(budget / (res * 4))));
  const data = j.faces[j.f].subarray(j.y * res * 4, (j.y + rows) * res * 4);
  gl.texSubImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X + j.f, 0, 0, j.y, res, rows, gl.RGBA, gl.UNSIGNED_BYTE, data);
  j.y += rows;
  if (j.y >= res) {
    j.y = 0;
    j.f++;
    if (j.f >= 6) gl.generateMipmap(gl.TEXTURE_CUBE_MAP);
  }
  return rows * res * 4;
}

/**
 * the far look on the graphics card, step by step; maps holds the raw faces (as farMaps makes them, its
 * own textures are never uploaded and get disposed here)
 */
export function uploadFar(renderer: WebGLRenderer, maps: FarMaps): FarUpload {
  // farMaps' faces are DataTextures
  const raw = (c: CubeTexture) => (c.images as { image: { data: Uint8Array } }[]).map((t) => t.image.data);
  const color = start(renderer, raw(maps.color), maps.res), normal = start(renderer, raw(maps.normal), maps.res);
  maps.color.dispose();
  maps.normal.dispose();
  const out: FarMaps = { ...maps, color: color.out, normal: normal.out };
  return {
    maps: out,
    step(budget = SLICE) {
      let used = 0;
      for (const j of [color, normal]) {
        while (used < budget) {
          const n = slice(renderer, j, budget - used);
          if (!n) break;
          used += n;
        }
      }
      return used;
    },
  };
}

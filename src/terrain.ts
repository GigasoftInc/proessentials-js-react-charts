export interface Terrain {
  /** Points per row, and the number of rows. */
  size: number;
  /** Elevations, row by row from south to north. */
  heights: Float32Array;
  lowest: number;
  highest: number;
}

const SIZE = 337;

/** The Grand Canyon as 337 x 337 elevations. */
export async function loadTerrain(): Promise<Terrain> {
  const response = await fetch(`./data/grand-canyon-${SIZE}x${SIZE}.bin`);
  if (!response.ok) throw new Error(`Terrain: HTTP ${response.status}`);
  const northToSouth = new Float32Array(await response.arrayBuffer());

  const heights = new Float32Array(northToSouth.length);
  let lowest = Infinity;
  let highest = -Infinity;
  for (let row = 0; row < SIZE; row++) {
    const source = northToSouth.subarray((SIZE - 1 - row) * SIZE, (SIZE - row) * SIZE);
    heights.set(source, row * SIZE);
    for (const height of source) {
      lowest = Math.min(lowest, height);
      highest = Math.max(highest, height);
    }
  }
  return { size: SIZE, heights, lowest, highest };
}

/** 0, 1, 2 ... for the X values of one row or the Y values of one column. */
export function positions(terrain: Terrain): Float64Array {
  return Float64Array.from({ length: terrain.size }, (_, index) => index);
}

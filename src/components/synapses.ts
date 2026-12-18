import * as THREE from 'three';

const RANGE = .44;
const SPEED = .72;
export const WAVE_SECONDS = RANGE / SPEED + .32;

// Schedule arrivals by distance along the graph. Nearby but unconnected
// folds of the cortex must not light up together.
export function createSynapses(nodes: THREE.Vector3[], edges: number[]) {
  const adjacent = nodes.map(() => [] as number[]);
  const lengths = new Float32Array(edges.length / 2);
  for (let i = 0; i < edges.length; i += 2) {
    const a = edges[i], b = edges[i+1];
    adjacent[a].push(i);
    adjacent[b].push(i+1);
    lengths[i/2] = nodes[a].distanceTo(nodes[b]);
  }
  const arrivals = new THREE.BufferAttribute(new Float32Array(nodes.length * 2).fill(-10), 2);
  const paths = new THREE.BufferAttribute(new Float32Array(edges.length * 4).fill(-10), 4);
  const distance = new Float64Array(nodes.length);

  function emit(source: number, now: number) {
    distance.fill(Infinity);
    distance[source] = 0;
    const queue = [source];
    for (let i = 0; i < queue.length; i++) {
      const node = queue[i];
      for (const endpoint of adjacent[node]) {
        const other = edges[endpoint ^ 1];
        const next = distance[node] + lengths[endpoint >> 1];
        if (next < RANGE && next < distance[other]) {
          distance[other] = next;
          queue.push(other);
        }
      }
    }
    for (const node of queue) {
      arrivals.setXY(node, now, distance[node] / SPEED);
      for (const endpoint of adjacent[node]) {
        const first = endpoint & ~1;
        const a = distance[edges[first]], b = distance[edges[first+1]];
        const length = lengths[first >> 1];
        // A wave can enter a segment from either side of a loop.
        const start = Math.min(a, b + length) / SPEED;
        const end = Math.min(b, a + length) / SPEED;
        paths.setXYZW(first, now, start, end, length / SPEED);
        paths.setXYZW(first + 1, now, start, end, length / SPEED);
      }
    }
    arrivals.needsUpdate = paths.needsUpdate = true;
  }
  return { arrivals, paths, emit };
}

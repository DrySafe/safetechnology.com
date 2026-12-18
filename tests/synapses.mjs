import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { createSynapses, WAVE_SECONDS } from '../src/components/synapses.ts';

// A fork, a second hop, a distant tip and an unrelated nearby fold.
const nodes = [[0,0],[.12,0],[0,.12],[-.12,0],[.3,0],[.5,0],[0,.01]]
  .map(([x,y])=>new Vector3(x,y,0));
const {emit,arrivals,paths} = createSynapses(nodes,[0,1,2,0,0,3,1,4,4,5]);
emit(0,10);
assert.equal(arrivals.getY(0),0);
for (const i of [1,2,3]) {
  assert.equal(arrivals.getX(i),10);
  assert.ok(arrivals.getY(i)>0 && arrivals.getY(i)<arrivals.getY(4));
}
assert.ok(arrivals.getY(4)<WAVE_SECONDS);
assert.equal(arrivals.getX(5),-10);
assert.equal(arrivals.getX(6),-10);
assert.equal(paths.getY(0),0);
assert.equal(paths.getZ(2),0);
assert.ok(paths.getW(0)>0);
console.log('PASS: branching, travel times, both edge directions, range and isolated nodes.');

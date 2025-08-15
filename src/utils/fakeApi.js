// Mock workers with different weights based on config
export const workers = [
  {
    id: "w1",
    name: "AlphaNode",
    cpu: "Ryzen 9 5950X",
    gpu: "RTX 4090",
    ram: 64,
    weight: 6,
  },
  {
    id: "w2",
    name: "BetaNode",
    cpu: "Core i9-12900K",
    gpu: "RTX 3080",
    ram: 32,
    weight: 4,
  },
  {
    id: "w3",
    name: "GammaNode",
    cpu: "Ryzen 7 5800X",
    gpu: "RTX 3070",
    ram: 32,
    weight: 3,
  },
  {
    id: "w4",
    name: "DeltaNode",
    cpu: "Core i7-12700F",
    gpu: "RTX 3060",
    ram: 16,
    weight: 2,
  },
];

// Simulate frame distribution: weighted by worker capability
export function distributeFrames(totalFrames) {
  const totalWeight = workers.reduce((s, w) => s + w.weight, 0);
  const base = workers.map((w) => ({
    ...w,
    frames: Math.floor(totalFrames * (w.weight / totalWeight)),
  }));
  let assigned = base.reduce((s, w) => s + w.frames, 0);
  // assign remainder greedily to strongest workers
  let idx = 0;
  while (assigned < totalFrames) {
    base[idx % base.length].frames += 1;
    assigned += 1;
    idx += 1;
  }
  return base;
}

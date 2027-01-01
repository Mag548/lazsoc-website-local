// Centre lines for the bent-glass wordmark, in hundredths of an em.
// Each group shares one switch during the sign's startup sequence.
export const tubes = [
  ['M3 78 C33 60 60 3 39 3 C20 3 -3 101 23 101 Q35 101 49 84'],
  ['M108 66 C109 28 57 38 50 73 C43 109 91 112 104 78',
   'M113 43 C108 64 88 120 130 91'],
  ['M132 48 C147 41 166 50 180 44 Q189 41 183 49 L139 93 C118 114 113 88 137 91 C155 94 170 111 196 91'],
  ['M246 54 C237 32 195 45 204 62 C210 74 247 70 238 89 C231 105 203 105 196 91'],
  ['M287 43 C327 43 318 101 279 101 C240 101 249 43 287 43 Z'],
  ['M378 54 C363 30 322 49 322 79 C322 105 352 108 374 86'],
];

export function traceWordmark() {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const curves = tubes.flatMap((strokes, letter) => strokes.map(stroke => {
    path.setAttribute('d', stroke);
    const length = path.getTotalLength();
    const closed = stroke.endsWith('Z');
    const steps = Math.ceil(length / 1.4);
    const points = Array.from({ length: closed ? steps : steps + 1 }, (_, i) => {
      const { x, y } = path.getPointAtLength(length * i / steps);
      return [x / 100, y / 100];
    });
    return { points, closed, joined: [false, false], letters: points.map(() => letter) };
  }));
  return { curves, letters: tubes.length, circuits: tubes.map((_, i) => i) };
}

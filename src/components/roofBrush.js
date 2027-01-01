// Rotate each beam into its own drawing direction. The reveal can then
// sweep across the paint and its loose bristles with one horizontal clip.
export function brushStroke(d, index) {
  const [x, y, ...coords] = d.match(/-?\d*\.?\d+/g).map(Number);
  const dx = coords.at(-2) - x;
  const dy = coords.at(-1) - y;
  const length = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx) * 180 / Math.PI;
  const local = (a, b) => [
    ((a - x) * dx + (b - y) * dy) / length,
    ((b - y) * dx - (a - x) * dy) / length,
  ];
  const [ax, ay] = local(coords[0], coords[1]);
  const [bx, by] = local(coords[2], coords[3]);
  const point = (t, offset) => {
    const u = 1 - t;
    const a = 3 * u * u * t;
    const b = 3 * u * t * t;
    const px = coords.length === 2 ? length * t : a * ax + b * bx + length * t ** 3;
    const py = coords.length === 2 ? 0 : a * ay + b * by;
    return px.toFixed(2) + ' ' + (py + offset).toFixed(2);
  };

  // Seed the grain by beam so resizing never changes the painted edges.
  let seed = (index + 1) * 7919;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const count = Math.max(8, Math.ceil(length / 3));
  const edge = side => Array.from({ length: count + 1 }, (_, i) => {
    const t = i / count;
    const pressure = 0.38 + 0.36 * Math.sin(Math.PI * t) + 0.59 * (random() - 0.5);
    return point(t, side * pressure);
  });
  const paint = 'M' + [...edge(1), ...edge(-1).reverse()].join('L') + 'Z';
  const bristles = [-1, 1, -1, 1].map((side, i) => {
    const offset = side * (i < 2 ? 1.04 : 1.72);
    const start = random() * (i < 2 ? 0.12 : 0.6);
    const end = i < 2 ? 1 - random() * 0.15 : start + 0.15 + random() * 0.23;
    const strand = Array.from({ length: 9 }, (_, j) =>
      point(start + (end - start) * j / 8, offset + (random() - 0.5) * 0.32));
    return 'M' + strand.join('L');
  }).join('');
  return { transform: `translate(${x} ${y}) rotate(${angle})`, paint, bristles };
}

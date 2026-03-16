export function smoothRatings(ratings: number[], percentWindow: number) {
  const total = ratings.length;
  const segmentSize = Math.max(1, Math.floor((percentWindow / 100) * total));
  const points: { x: number; y: number }[] = [];
  for (let start = 0; start < total; start += segmentSize) {
    const end = Math.min(start + segmentSize, total);
    const segment = ratings.slice(start, end);
    const avg = segment.reduce((a, b) => a + b, 0) / segment.length;
    const midpoint = start + segment.length / 2 + 0.5;
    points.push({
      x: midpoint,
      y: avg,
    });
  }
  return points;
}

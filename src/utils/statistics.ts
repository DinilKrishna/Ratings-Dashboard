import { flattenEpisodes } from "./flatten";

export function computeStats(data: any, anime: string, mode: string) {
  const flattened = flattenEpisodes(data[anime]);
  const ratings = flattened.map((f) => f.rating);

  const max = Math.max(...ratings);
  const min = Math.min(...ratings);

  const avg = ratings.reduce((a, b) => a + b) / ratings.length;

  const nineCount = ratings.filter((r) => r >= 9).length;

  const nineValue =
    mode === "percent" ? (nineCount / ratings.length) * 100 : nineCount;

  const sorted = [...ratings].sort((a, b) => a - b);

  const mid = Math.floor(sorted.length / 2);

  const median =
    sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;

  const bestEpisodes: string[] = [];
  const worstEpisodes: string[] = [];

  flattened.forEach((f) => {
    if (f.rating === max) bestEpisodes.push(`S${f.season} EP${f.episode}`);
    if (f.rating === min) worstEpisodes.push(`S${f.season} EP${f.episode}`);
  });

  return {
    anime,
    episodes: ratings.length,
    highest: max,
    lowest: min,
    avg,
    nine: nineValue,
    best: bestEpisodes,
    worst: worstEpisodes,
    median,
  };
}

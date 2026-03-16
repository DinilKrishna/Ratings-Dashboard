export function flattenEpisodes(animeData: any): number[] {
  const ratings: number[] = [];

  Object.keys(animeData)
    .sort((a, b) => Number(a) - Number(b))
    .forEach((season) => {
      const eps = animeData[season];

      Object.keys(eps)
        .sort((a, b) => Number(a) - Number(b))
        .forEach((ep) => {
          ratings.push(eps[ep]);
        });
    });

  return ratings;
}

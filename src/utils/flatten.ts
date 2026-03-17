export function flattenEpisodes(animeData: any): { rating: number; season: string; episode: string }[] {
  const ratings: { rating: number; season: string; episode: string }[] = [];

  Object.keys(animeData)
    .sort((a, b) => Number(a) - Number(b))
    .forEach((season) => {
      const eps = animeData[season];

      Object.keys(eps)
        .sort((a, b) => Number(a) - Number(b))
        .forEach((ep) => {
          ratings.push({ rating: eps[ep], season, episode: ep });
        });
    });

  return ratings;
}

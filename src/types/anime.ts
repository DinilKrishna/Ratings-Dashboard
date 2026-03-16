export type EpisodeMap = {
  [episode: number]: number
}

export type SeasonMap = {
  [season: number]: EpisodeMap
}

export type AnimeData = {
  [anime: string]: SeasonMap
}
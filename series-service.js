// A1
export function getEpisodeTitle(show, seasonIndex, episodeIndex) {
  return show.seasons[seasonIndex].episodes[episodeIndex].title;
}

// A2
export function getLastSeasonNumber(show) {
  return show.seasons.at(-1)?.number ?? 0;
}

// A3
export function getNextSeasonYear(show) {
  return show.nextSeason?.year ?? "No announcement";
}
// B1
export function getById(series, id) {
  return series.find(show => show.id === id);
}

// B2
export function getSeasonsCount(series) {
  return series.map(show => ({
    title: show.title,
    seasons: show.seasons.length
  }));
}

// B3
export function hasTopEpisode(show, minRating) {
  return show.seasons.some(season =>
    season.episodes.some(episode => episode.rating >= minRating)
  );
}

// B4
export function getCreatorsFrom(series, country) {
  return series
    .filter(show => show.creator.country === country)
    .map(show => show.creator.name);
}

// B5
export function sortByStartYear(series) {
  return [...series].sort((a, b) => a.startYear - b.startYear);
}
// C1
export function renameSeries(series, id, newTitle) {
  return series.map(show =>
    show.id === id ? { ...show, title: newTitle } : show
  );
}

// C2
export function addSeason(series, showId, season) {
  return series.map(show =>
    show.id === showId
      ? { ...show, seasons: [...show.seasons, season] }
      : show
  );
}

// C3
export function addEpisode(series, showId, seasonNumber, episode) {
  return series.map(show =>
    show.id === showId
      ? {
          ...show,
          seasons: show.seasons.map(season =>
            season.number === seasonNumber
              ? { ...season, episodes: [...season.episodes, episode] }
              : season
          )
        }
      : show
  );
}
// Before June 1: returns current calendar year (the season in progress / upcoming)
// June 1 or later: returns next year (the upcoming spring season)
export function getSeasonYear(): number {
  const now = new Date();
  const june1 = new Date(now.getFullYear(), 5, 1);
  return now >= june1 ? now.getFullYear() + 1 : now.getFullYear();
}

export function getCurrentYear(): number {
  return new Date().getFullYear();
}

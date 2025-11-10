import { CITY_DATA } from "./constants";

const getLevenshteinDistance = (stringOne, stringTwo) => {
  const track = Array(stringTwo.length + 1)
    .fill(null)
    .map(() => Array(stringOne.length + 1).fill(null));

  for (let i = 0; i <= stringOne.length; i += 1) {
    track[0][i] = i;
  }
  for (let j = 0; j <= stringTwo.length; j += 1) {
    track[j][0] = j;
  }

  for (let j = 1; j <= stringTwo.length; j += 1) {
    for (let i = 1; i <= stringOne.length; i += 1) {
      const indicator = stringOne[i - 1] === stringTwo[j - 1] ? 0 : 1;
      track[j][i] = Math.min(
        track[j][i - 1] + 1,
        track[j - 1][i] + 1,
        track[j - 1][i - 1] + indicator
      );
    }
  }
  return track[stringTwo.length][stringOne.length];
};

const MAX_SUGGESTIONS = 8;

export const getRankedSuggestions = (inputValue) => {
  if (!inputValue) {
    return [];
  }

  const cityScores = CITY_DATA.map((cityName) => {
    const levenshteinDistance = getLevenshteinDistance(inputValue, cityName);

    let priorityScore = levenshteinDistance;
    if (cityName === inputValue) {
      priorityScore = -Infinity;
    }
    if (cityName.startsWith(inputValue)) {
      priorityScore -= 1000;
    } else if (cityName.includes(inputValue)) {
      priorityScore -= 500;
    }

    return {
      name: cityName,
      score: priorityScore,
      distance: levenshteinDistance,
    };
  });
  const rankedSuggestions = cityScores
    .sort((a, b) => {
      if (a.score !== b.score) {
        return a.score - b.score;
      }
      if (a.distance !== b.distance) {
        return a.distance - b.distance;
      }
      return a.name.localeCompare(b.name);
    })
    .filter((item) => item.score < Infinity)
    .slice(0, MAX_SUGGESTIONS)
    .map((item) => item.name);

  return rankedSuggestions;
};

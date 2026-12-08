/*
  search.js — what the "Search" box matches.

  One box finds everything: people's names, recipe names, ingredients,
  and cook times. For times, typing "30" or "30 min" or "1 hr" finds
  recipes that take that long or less.
*/

// If the search looks like a time ("45", "45 min", "1 hr 30", "2 hours"),
// return it in minutes. Otherwise return null.
function parseSearchTime(query) {
  const text = query.toLowerCase().trim();
  // A time search has a number in it, and nothing but numbers,
  // spaces and time words. ("2 eggs" is not a time search.)
  if (!/[0-9]/.test(text)) return null;
  const withoutTimeWords = text.replace(/hours|hour|hrs|hr|h|minutes|minute|mins|min|m/g, " ");
  if (!/^[0-9\s.]*$/.test(withoutTimeWords)) return null;

  const hourMatch = text.match(/([0-9.]+)\s*(h|hr|hrs|hour|hours)\b/);
  const minuteMatch = text.match(/([0-9]+)\s*(m|min|mins|minute|minutes)?\s*$/);

  let minutes = 0;
  if (hourMatch) {
    minutes = minutes + parseFloat(hourMatch[1]) * 60;
    // "1 hr 30" -> the 30 after the hours are minutes
    const afterHours = text.slice(text.indexOf(hourMatch[0]) + hourMatch[0].length);
    const extra = afterHours.match(/([0-9]+)/);
    if (extra) minutes = minutes + parseInt(extra[1], 10);
  } else if (minuteMatch) {
    minutes = parseInt(minuteMatch[1], 10);
  }
  return minutes > 0 ? Math.round(minutes) : null;
}

// Does this recipe match what was typed?
function recipeMatches(recipe, query) {
  const text = query.toLowerCase().trim();
  if (text === "") return true;

  // A time search: recipes that take that long or less.
  const minutes = parseSearchTime(text);
  if (minutes !== null) return recipe.totalMinutes <= minutes;

  if (recipe.name.toLowerCase().includes(text)) return true;
  for (const ingredient of recipe.ingredients) {
    if (ingredient.item.toLowerCase().includes(text)) return true;
  }
  return false;
}

function personMatches(person, query) {
  const text = query.toLowerCase().trim();
  return text !== "" && person.name.toLowerCase().includes(text);
}

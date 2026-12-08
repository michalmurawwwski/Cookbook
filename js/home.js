/*
  home.js — the home page.

  When the Search box is empty, it shows "Recently opened".
  When you type, it shows the people and recipes that match.
*/

renderHeader();

const data = loadData();
const searchInput = document.getElementById("search");
document.getElementById("search-icon").innerHTML = ICONS.search;

// One row for a person: initial, name, arrow.
function personRow(person) {
  return (
    '<a class="row" href="profile.html?id=' + encodeURIComponent(person.id) + '">' +
      initialHtml(person) +
      '<span class="row-name">' + escapeHtml(person.name) + '</span>' +
      ICONS.chevron +
    '</a>'
  );
}

// One row for a recipe: small photo, name, whose it is and how long it takes.
function recipeRow(recipe) {
  const owner = findPerson(data, recipe.owner);
  const ownerName = owner ? owner.name : "";
  return (
    '<a class="row" href="recipe.html?id=' + encodeURIComponent(recipe.id) + '">' +
      thumbHtml(recipe, "thumb-small") +
      '<span class="row-name">' + escapeHtml(recipe.name) + '</span>' +
      '<span class="row-extra">' + escapeHtml(ownerName) + ' · ' + formatTime(recipe.totalMinutes) + '</span>' +
    '</a>'
  );
}

// "Recently opened" list.
function showRecent() {
  let rows = "";
  for (const entry of getRecentlyOpened()) {
    if (entry.kind === "person") {
      const person = findPerson(data, entry.id);
      if (person) rows += personRow(person);
    } else {
      const recipe = findRecipe(data, entry.id);
      if (recipe) rows += recipeRow(recipe);
    }
  }

  const box = document.getElementById("recent");
  if (rows === "") {
    box.innerHTML = ""; // nothing opened yet: just show "See everyone"
  } else {
    box.innerHTML = '<h2 class="section-label">Recently opened</h2><div class="row-list">' + rows + '</div>';
  }
}

// Show what matches the search.
function showResults(query) {
  const people = data.people.filter(function (person) { return personMatches(person, query); });
  const recipes = data.recipes.filter(function (recipe) { return recipeMatches(recipe, query); });

  let html = "";
  if (people.length > 0) {
    html += '<h2 class="section-label">People</h2><div class="row-list">' + people.map(personRow).join("") + '</div>';
  }
  if (recipes.length > 0) {
    const gap = people.length > 0 ? ' style="margin-top: 28px"' : "";
    html += '<h2 class="section-label"' + gap + '>Recipes</h2><div class="row-list">' + recipes.map(recipeRow).join("") + '</div>';
  }
  if (html === "") {
    html = '<p class="empty">Nothing found.</p>';
  }
  document.getElementById("results").innerHTML = html;
}

// If someone pastes a cookbook link, take them straight there.
function openPastedLink(text) {
  const match = text.match(/(profile|recipe)\.html\?id=([^&\s#]+)/);
  if (match) {
    window.location.href = match[1] + ".html?id=" + match[2];
    return true;
  }
  return false;
}

// Runs every time the Search box changes.
searchInput.addEventListener("input", function () {
  const query = searchInput.value;
  if (openPastedLink(query)) return;

  const searching = query.trim() !== "";
  document.getElementById("results").hidden = !searching;
  document.getElementById("start").hidden = searching;
  if (searching) showResults(query);
});

showRecent();

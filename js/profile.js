/*
  profile.js — one person's page: a grey sidebar and their list of recipes.

  If it's your own page ("me" in the data), you also get:
  - "Add a recipe"
  - "Arrange recipes", which shows up/down buttons so you can choose
    the order your friends see.
*/

renderHeader();

const data = loadData();
const person = findPerson(data, getParam("id"));
const profileBox = document.getElementById("profile");

let arranging = false; // true while the owner is reordering
let searchText = "";   // what's typed in this page's Search box

if (!person) {
  profileBox.innerHTML = '<div class="not-found"><h1>No one here</h1><p class="muted">This link doesn\'t match anyone. <a href="index.html">Go to the start</a>.</p></div>';
} else {
  document.title = person.name + " · Cookbook";
  rememberOpened("person", person.id);
  renderPage();
}

// Is the person looking at the page the owner of it?
function isMine() {
  return person.id === data.me;
}

// Draws the whole page. Called again whenever something changes.
function renderPage() {
  profileBox.innerHTML = sidebarHtml() + '<main class="profile-main">' + searchHtml() + '<div class="row-list" id="recipe-list"></div></main>';
  renderList();
  hookUpSidebar();

  const search = document.getElementById("profile-search");
  if (!search) return; // there's no Search box while arranging
  search.value = searchText;
  search.addEventListener("input", function () {
    searchText = search.value;
    renderList();
  });
}

function sidebarHtml() {
  let html =
    '<aside class="profile-sidebar">' +
      initialHtml(person, "initial-big") +
      '<div>' +
        '<h1>' + escapeHtml(person.name) + '</h1>' +
        (person.about ? '<p>' + escapeHtml(person.about) + '</p>' : '') +
      '</div>' +
      '<button class="button" id="copy-link">Copy link to this page</button>';

  if (isMine()) {
    html +=
      '<div class="owner-tools">' +
        '<a class="button" href="recipe.html?new=1">Add a recipe</a>' +
        '<button class="button' + (arranging ? ' button-dark' : '') + '" id="arrange">' +
          (arranging ? 'Done arranging' : 'Arrange recipes') +
        '</button>' +
        '<span class="note">Only you see this. Friends see your recipes in the order you set.</span>' +
      '</div>';
  }
  return html + '</aside>';
}

function searchHtml() {
  // No search while arranging: you want to see the whole list then.
  if (arranging) return '';
  return '<label class="search-box">' + ICONS.search +
    '<input type="search" id="profile-search" placeholder="Search" aria-label="Search" autocomplete="off"></label>';
}

// The list of recipes on the right.
function renderList() {
  const list = document.getElementById("recipe-list");
  let recipes = recipesOf(data, person);

  if (recipes.length === 0) {
    list.innerHTML = '<p class="empty">No recipes yet.</p>';
    return;
  }

  if (!arranging) {
    recipes = recipes.filter(function (recipe) { return recipeMatches(recipe, searchText); });
    if (recipes.length === 0) {
      list.innerHTML = '<p class="empty">Nothing found.</p>';
      return;
    }
  }

  let html = "";
  recipes.forEach(function (recipe, index) {
    if (arranging) {
      // A row with up/down buttons. Not a link, so you don't open it by accident.
      html +=
        '<div class="row recipe-row arranging">' +
          thumbHtml(recipe) +
          '<span class="row-name">' + escapeHtml(recipe.name) + '</span>' +
          '<div class="arrange-buttons">' +
            '<button class="button icon-button" data-move="-1" data-index="' + index + '" aria-label="Move ' + escapeHtml(recipe.name) + ' up"' + (index === 0 ? ' disabled' : '') + '>' + ICONS.up + '</button>' +
            '<button class="button icon-button" data-move="1" data-index="' + index + '" aria-label="Move ' + escapeHtml(recipe.name) + ' down"' + (index === recipes.length - 1 ? ' disabled' : '') + '>' + ICONS.down + '</button>' +
          '</div>' +
        '</div>';
    } else {
      // A normal row: photo, name, total time.
      html +=
        '<a class="row recipe-row" href="recipe.html?id=' + encodeURIComponent(recipe.id) + '">' +
          thumbHtml(recipe) +
          '<span class="row-name">' + escapeHtml(recipe.name) + '</span>' +
          '<span class="row-extra">' + formatTime(recipe.totalMinutes) + '</span>' +
        '</a>';
    }
  });
  list.innerHTML = html;

  // Up/down buttons: swap the recipe with its neighbour, save, redraw.
  for (const button of list.querySelectorAll("[data-move]")) {
    button.addEventListener("click", function () {
      const from = Number(button.dataset.index);
      const to = from + Number(button.dataset.move);
      moveRecipe(from, to);
    });
  }
}

function moveRecipe(from, to) {
  const order = person.recipes;
  const moving = order[from];
  order[from] = order[to];
  order[to] = moving;
  saveData(data);
  renderList();
  // Keep the keyboard focus on the same recipe's button after redrawing.
  const sameButton = document.querySelector('[data-index="' + to + '"][data-move="' + (to - from) + '"]');
  if (sameButton && !sameButton.disabled) sameButton.focus();
}

function hookUpSidebar() {
  const copyButton = document.getElementById("copy-link");
  copyButton.addEventListener("click", function () {
    copyText(window.location.href).then(function () {
      copyButton.textContent = "Link copied";
      setTimeout(function () { copyButton.textContent = "Copy link to this page"; }, 2000);
    });
  });

  const arrangeButton = document.getElementById("arrange");
  if (arrangeButton) {
    arrangeButton.addEventListener("click", function () {
      arranging = !arranging;
      renderPage();
      document.getElementById("arrange").focus();
    });
  }
}

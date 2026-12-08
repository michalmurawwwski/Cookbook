/*
  store.js — loading, saving and small helpers that every page uses.

  Where is the data kept?
  For now the cookbook is a local page with no server, so the data is
  kept in the browser's "localStorage". That is a small storage area
  (about 5 MB) that belongs to this browser on this computer.
  When we put the site online later, these functions are the only place
  that has to change: they will talk to a server instead.
*/

const STORAGE_KEY = "cookbook-data";
const RECENT_KEY = "cookbook-recently-opened";

/* ---------- Loading and saving ---------- */

// Get all the cookbook data. The first time, this is the sample data.
function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  // A deep copy, so changes never touch SAMPLE_DATA itself.
  return JSON.parse(JSON.stringify(SAMPLE_DATA));
}

// Save all the cookbook data. Returns true if it worked.
function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    // This happens when storage is full (usually too many big pictures).
    alert("Couldn't save: the browser's storage is full. Try removing a picture or two.");
    return false;
  }
}

/* ---------- Finding things ---------- */

function findPerson(data, personId) {
  return data.people.find(function (person) { return person.id === personId; });
}

function findRecipe(data, recipeId) {
  return data.recipes.find(function (recipe) { return recipe.id === recipeId; });
}

// A person's recipes as full objects, in the order they arranged them.
function recipesOf(data, person) {
  const list = [];
  for (const recipeId of person.recipes) {
    const recipe = findRecipe(data, recipeId);
    if (recipe) list.push(recipe);
  }
  return list;
}

// Make a new id from a name, e.g. "Lemon Pasta" -> "lemon-pasta".
// Adds -2, -3 ... if that id is already taken.
function makeId(name, data) {
  let base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (base === "") base = "recipe";
  let id = base;
  let number = 2;
  while (findRecipe(data, id)) {
    id = base + "-" + number;
    number = number + 1;
  }
  return id;
}

/* ---------- Recently opened (for the home page) ---------- */

// Remember that someone opened a person's page or a recipe.
// kind is "person" or "recipe".
function rememberOpened(kind, id) {
  let recent = getRecentlyOpened();
  // Take it out if it's already there, then put it at the front.
  recent = recent.filter(function (entry) { return !(entry.kind === kind && entry.id === id); });
  recent.unshift({ kind: kind, id: id });
  recent = recent.slice(0, 6); // keep the 6 latest
  localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
}

function getRecentlyOpened() {
  const saved = localStorage.getItem(RECENT_KEY);
  return saved ? JSON.parse(saved) : [];
}

/* ---------- Small helpers ---------- */

// Read a value from the page address, e.g. getParam("id") on
// "recipe.html?id=pierogi" gives "pierogi".
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// 90 -> "1 hr 30 min", 45 -> "45 min", 120 -> "2 hr"
function formatTime(minutes) {
  minutes = Number(minutes) || 0;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return rest + " min";
  if (rest === 0) return hours + " hr";
  return hours + " hr " + rest + " min";
}

// Makes text safe to put inside HTML. Without this, a recipe called
// "<b>Soup" would turn bold instead of showing the < and >.
function escapeHtml(text) {
  return String(text == null ? "" : text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// The grey square with a person's first letter.
function initialHtml(person, extraClass) {
  const letter = person.name.trim().charAt(0).toUpperCase();
  return '<div class="initial ' + (extraClass || "") + '" aria-hidden="true">' + escapeHtml(letter) + "</div>";
}

// A recipe's small photo, or a plain grey box if it has none.
function thumbHtml(recipe, extraClass) {
  const cls = "thumb " + (extraClass || "");
  if (recipe.photo) {
    return '<img class="' + cls + '" src="' + escapeHtml(recipe.photo) + '" alt="">';
  }
  return '<div class="' + cls + '" aria-hidden="true"></div>';
}

// Copy text to the clipboard. Works on local files too.
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  // Older way, for when the modern one isn't allowed.
  const box = document.createElement("textarea");
  box.value = text;
  document.body.appendChild(box);
  box.select();
  document.execCommand("copy");
  box.remove();
  return Promise.resolve();
}

/* ---------- The header at the top of every page ---------- */

function renderHeader() {
  const data = loadData();
  const header = document.getElementById("site-header");
  header.innerHTML =
    '<a class="home-link" href="index.html">Cookbook</a>' +
    '<a class="my-link" href="profile.html?id=' + encodeURIComponent(data.me) + '">My cookbook</a>';
}

// Small icons, drawn with lines so they match the plain style.
const ICONS = {
  search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>',
  clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>',
  chevron: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#737373" stroke-width="2" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>',
  up: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 15l6-6 6 6"></path></svg>',
  down: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>',
  picture: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="5" width="18" height="14"></rect><circle cx="9" cy="10" r="1.5"></circle><path d="M21 16l-5-5-8 8"></path></svg>'
};

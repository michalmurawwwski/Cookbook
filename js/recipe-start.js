/*
  recipe-start.js — decides whether recipe.html shows or edits a recipe.
  It runs last, after recipe.js and editor.js have been loaded.
*/

renderHeader();

(function start() {
  const data = loadData();
  const page = document.getElementById("page");

  // Starting a brand new recipe
  if (getParam("new")) {
    startEditor(page, data, null);
    return;
  }

  const recipe = findRecipe(data, getParam("id"));
  if (!recipe) {
    page.innerHTML = '<div class="not-found"><h1>Recipe not found</h1><p class="muted">This link doesn\'t match a recipe. <a href="index.html">Go to the start</a>.</p></div>';
    return;
  }

  // Only the owner can edit
  if (getParam("edit") && recipe.owner === data.me) {
    startEditor(page, data, recipe);
  } else {
    showRecipe(page, data, recipe);
  }
})();

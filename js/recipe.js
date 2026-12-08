/*
  recipe.js — shows one recipe.

  Layout, top to bottom:
    name, total time, "Show pictures and videos" checkbox, ingredients
    (with the finished-dish photo to the right, if there is one)
    then the steps, each with its picture or video beside it.
*/

const SHOW_MEDIA_KEY = "cookbook-show-step-media";

function showRecipe(page, data, recipe) {
  const owner = findPerson(data, recipe.owner);
  document.title = recipe.name + " · Cookbook";
  rememberOpened("recipe", recipe.id);

  // Does any step have a picture or video? If not, skip the checkbox.
  const anyStepMedia = recipe.steps.some(function (step) { return step.media; });
  const showMedia = localStorage.getItem(SHOW_MEDIA_KEY) !== "no";

  let html = '<main class="recipe' + (showMedia ? '' : ' hide-step-media') + '" id="recipe">';

  // ----- Top: name, time, checkbox, ingredients, dish photo -----
  html += '<div class="recipe-top"><div class="recipe-top-text">';
  html += '<div class="recipe-heading">';
  if (owner) {
    html += '<a class="back-link" href="profile.html?id=' + encodeURIComponent(owner.id) + '">&larr; ' + escapeHtml(owner.name) + '\'s recipes</a>';
  }
  html += '<h1>' + escapeHtml(recipe.name) + '</h1>';
  html += '<div class="total-time">' + ICONS.clock + '<span>Total time: ' + formatTime(recipe.totalMinutes) + '</span></div>';
  html += '</div>';

  if (recipe.owner === data.me) {
    html += '<div class="recipe-actions"><a class="button" href="recipe.html?id=' + encodeURIComponent(recipe.id) + '&edit=1">Edit this recipe</a></div>';
  }

  if (anyStepMedia) {
    html +=
      '<label class="media-toggle">' +
        '<input type="checkbox" id="media-toggle"' + (showMedia ? ' checked' : '') + '>' +
        'Show pictures and videos in the steps' +
      '</label>';
  }

  html += '<section><h2>Ingredients</h2>' + ingredientsHtml(recipe) + '</section>';
  html += '</div>'; // end recipe-top-text

  if (recipe.photo) {
    html += '<img class="dish-photo" src="' + escapeHtml(recipe.photo) + '" alt="' + escapeHtml(recipe.name) + '">';
  }
  html += '</div>'; // end recipe-top

  // ----- Steps -----
  html += '<section><h2>Instructions</h2><ol class="steps">';
  recipe.steps.forEach(function (step, index) {
    html += stepHtml(step, index);
  });
  html += '</ol></section></main>';

  page.innerHTML = html;

  // Tick/untick "Show pictures and videos": hide or show all step media,
  // and remember the choice for next time.
  const toggle = document.getElementById("media-toggle");
  if (toggle) {
    toggle.addEventListener("change", function () {
      document.getElementById("recipe").classList.toggle("hide-step-media", !toggle.checked);
      localStorage.setItem(SHOW_MEDIA_KEY, toggle.checked ? "yes" : "no");
    });
  }
}

function ingredientsHtml(recipe) {
  let rows = "";
  for (const ingredient of recipe.ingredients) {
    rows +=
      '<tr>' +
        '<td class="amount">' + escapeHtml(ingredient.amount) + '</td>' +
        '<td>' + escapeHtml(ingredient.item) + '</td>' +
      '</tr>';
  }
  return '<table class="ingredients"><tbody>' + rows + '</tbody></table>';
}

// One step. The class "place-right/left/below" decides where the media sits.
function stepHtml(step, index) {
  let html = '<li class="step place-' + (step.place || 'right') + '">';
  html += '<span class="step-number">' + (index + 1) + '</span>';
  html += '<div class="step-words">';
  if (step.title) html += '<span class="step-title">' + escapeHtml(step.title) + '</span>';
  html += '<p class="step-text">' + escapeHtml(step.text) + '</p>';
  html += '</div>';
  if (step.media) {
    html += '<div class="step-media">' + mediaHtml(step.media, "Step " + (index + 1)) + '</div>';
  }
  return html + '</li>';
}

// A picture or a video player.
function mediaHtml(media, label) {
  if (media.type === "video") {
    return '<video src="' + escapeHtml(media.src) + '" controls preload="metadata" aria-label="' + escapeHtml(label) + ' video"></video>';
  }
  return '<img src="' + escapeHtml(media.src) + '" alt="' + escapeHtml(label) + ' picture">';
}

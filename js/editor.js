/*
  editor.js — edit a recipe right on its page.

  Everything you can change sits in a dashed box. A yellow bar at the
  top has Save and Cancel. Nothing is saved until you press Save.

  How it works:
  - We make a copy of the recipe called "draft".
  - Typing in a box changes the draft.
  - Buttons like "Add step" change the draft and then redraw the page.
  - Save copies the draft back into the cookbook data and stores it.
*/

function startEditor(page, data, recipe) {
  const isNew = recipe === null;

  // The copy we edit. A new recipe starts with one empty ingredient and step.
  const draft = isNew
    ? {
        id: null,
        owner: data.me,
        name: "",
        photo: "",
        totalMinutes: 0,
        ingredients: [{ amount: "", item: "" }],
        steps: [newStep()]
      }
    : JSON.parse(JSON.stringify(recipe));

  // Which picture is being chosen right now: "photo" or a step number.
  let choosingFor = null;

  document.title = (isNew ? "New recipe" : "Editing " + recipe.name) + " · Cookbook";

  function newStep() {
    return { title: "", text: "", media: null, place: "right" };
  }

  /* ---------- Drawing the page ---------- */

  function render() {
    const hours = Math.floor(draft.totalMinutes / 60);
    const minutes = draft.totalMinutes % 60;

    let html =
      '<div class="save-bar">' +
        '<span id="save-message">You\'re editing this recipe. Dashed boxes can be typed into.</span>' +
        '<div class="buttons">' +
          (isNew ? '' : '<button class="button" data-action="delete">Delete recipe</button>') +
          '<button class="button" data-action="cancel">Cancel</button>' +
          '<button class="button button-dark" data-action="save">Save</button>' +
        '</div>' +
      '</div>';

    html += '<main class="recipe">';

    // ----- Top part -----
    html += '<div class="recipe-top"><div class="recipe-top-text">';
    html += '<input class="edit-box edit-name" data-field="name" aria-label="Recipe name" placeholder="Recipe name" value="' + escapeHtml(draft.name) + '">';
    html +=
      '<div class="total-time">Total time:' +
        '<input class="edit-box edit-number" type="number" min="0" data-field="hours" aria-label="Hours" value="' + hours + '">hr' +
        '<input class="edit-box edit-number" type="number" min="0" max="59" data-field="minutes" aria-label="Minutes" value="' + minutes + '">min' +
      '</div>';

    html += '<section><h2>Ingredients</h2><table class="ingredients editing"><tbody>';
    draft.ingredients.forEach(function (ingredient, i) {
      html +=
        '<tr>' +
          '<td class="amount"><input class="edit-box edit-amount" data-field="amount" data-i="' + i + '" aria-label="Amount" placeholder="Amount" value="' + escapeHtml(ingredient.amount) + '"></td>' +
          '<td><input class="edit-box edit-item" data-field="item" data-i="' + i + '" aria-label="Ingredient" placeholder="Ingredient" value="' + escapeHtml(ingredient.item) + '"></td>' +
          '<td class="remove"><button class="button icon-button" data-action="remove-ingredient" data-i="' + i + '" aria-label="Remove ingredient">&times;</button></td>' +
        '</tr>';
    });
    html += '</tbody></table>';
    html += '<button class="button" data-action="add-ingredient" style="margin-top: 12px">+ Add ingredient</button></section>';
    html += '</div>'; // end recipe-top-text

    // Finished-dish photo, to the right of the ingredients
    html += '<div class="dish-photo-box">';
    if (draft.photo) {
      html +=
        '<div class="media-preview">' +
          '<img class="dish-photo" src="' + escapeHtml(draft.photo) + '" alt="Photo of the finished dish" style="width: 100%">' +
          '<div class="media-buttons">' +
            '<button class="button button-small" data-action="choose-photo">Replace</button>' +
            '<button class="button button-small" data-action="remove-photo">Remove</button>' +
          '</div>' +
        '</div>';
    } else {
      html += '<button class="add-media" data-action="choose-photo">' + ICONS.picture + '<span>Add a photo of the finished dish (optional)</span></button>';
    }
    html += '</div></div>'; // end dish-photo-box, recipe-top

    // ----- Steps -----
    html += '<section><h2>Instructions</h2><ol class="steps">';
    draft.steps.forEach(function (step, i) {
      html += editStepHtml(step, i);
    });
    html += '</ol><button class="button" data-action="add-step" style="margin-top: 12px">+ Add step</button></section>';

    // One hidden file picker, shared by every "add picture" button
    html += '<input type="file" class="hidden-file-input" id="file-picker">';
    html += '</main>';

    page.innerHTML = html;
  }

  function editStepHtml(step, i) {
    const last = draft.steps.length - 1;
    let html = '<li class="step place-' + step.place + '">';
    html += '<span class="step-number">' + (i + 1) + '</span>';

    // Words
    html +=
      '<div class="step-words">' +
        '<input class="edit-box edit-title" data-field="step-title" data-i="' + i + '" aria-label="Step ' + (i + 1) + ' title" placeholder="Short title (optional)" value="' + escapeHtml(step.title) + '">' +
        '<textarea class="edit-box edit-text" rows="3" data-field="step-text" data-i="' + i + '" aria-label="Step ' + (i + 1) + ' instructions" placeholder="What to do">' + escapeHtml(step.text) + '</textarea>' +
        '<div class="step-tools">' +
          '<button class="button button-small" data-action="step-up" data-i="' + i + '"' + (i === 0 ? ' disabled' : '') + '>Move up</button>' +
          '<button class="button button-small" data-action="step-down" data-i="' + i + '"' + (i === last ? ' disabled' : '') + '>Move down</button>' +
          '<button class="button button-small" data-action="remove-step" data-i="' + i + '">Remove step</button>' +
        '</div>' +
      '</div>';

    // Picture or video
    html += '<div class="step-media">';
    if (step.media) {
      html +=
        '<div class="media-preview">' +
          mediaHtml(step.media, "Step " + (i + 1)) +
          '<div class="media-buttons">' +
            '<button class="button button-small" data-action="choose-step-media" data-i="' + i + '">Replace</button>' +
            '<button class="button button-small" data-action="remove-step-media" data-i="' + i + '">Remove</button>' +
          '</div>' +
        '</div>';
      if (step.media.type === "video") {
        html += '<p class="media-note">Keep a copy of this video at <strong>' + escapeHtml(step.media.src) + '</strong> inside the cookbook folder.</p>';
      }
      // Where the picture goes
      html += '<fieldset class="place-choice"><legend>Picture goes</legend>';
      for (const place of ["right", "left", "below"]) {
        const label = place.charAt(0).toUpperCase() + place.slice(1);
        html +=
          '<label><input type="radio" name="place-' + i + '" data-field="place" data-i="' + i + '" value="' + place + '"' +
          (step.place === place ? ' checked' : '') + '>' + label + '</label>';
      }
      html += '</fieldset>';
    } else {
      html += '<button class="add-media" data-action="choose-step-media" data-i="' + i + '">' + ICONS.picture + '<span>Add picture or video (optional)</span></button>';
    }
    html += '</div></li>';
    return html;
  }

  /* ---------- Typing in boxes ---------- */

  page.addEventListener("input", function (event) {
    const box = event.target;
    const field = box.dataset.field;
    const i = Number(box.dataset.i);

    if (field === "name") draft.name = box.value;
    if (field === "hours" || field === "minutes") {
      const hours = Number(page.querySelector('[data-field="hours"]').value) || 0;
      const minutes = Number(page.querySelector('[data-field="minutes"]').value) || 0;
      draft.totalMinutes = hours * 60 + minutes;
    }
    if (field === "amount") draft.ingredients[i].amount = box.value;
    if (field === "item") draft.ingredients[i].item = box.value;
    if (field === "step-title") draft.steps[i].title = box.value;
    if (field === "step-text") draft.steps[i].text = box.value;
  });

  // Radio buttons send "change" rather than "input" in some browsers.
  page.addEventListener("change", function (event) {
    const box = event.target;
    if (box.dataset.field === "place") {
      draft.steps[Number(box.dataset.i)].place = box.value;
      render();
      const again = page.querySelector('input[name="place-' + box.dataset.i + '"][value="' + box.value + '"]');
      if (again) again.focus();
    }
    if (box.id === "file-picker" && box.files.length > 0) {
      useChosenFile(box.files[0]);
    }
  });

  /* ---------- Buttons ---------- */

  page.addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    const i = Number(button.dataset.i);

    if (action === "save") return save();
    if (action === "cancel") return leave();
    if (action === "delete") return deleteRecipe();

    if (action === "add-ingredient") {
      draft.ingredients.push({ amount: "", item: "" });
      render();
      focusLast('[data-field="amount"]');
    }
    if (action === "remove-ingredient") {
      draft.ingredients.splice(i, 1);
      render();
    }
    if (action === "add-step") {
      draft.steps.push(newStep());
      render();
      focusLast('[data-field="step-title"]');
    }
    if (action === "remove-step") {
      draft.steps.splice(i, 1);
      render();
    }
    if (action === "step-up" || action === "step-down") {
      const to = action === "step-up" ? i - 1 : i + 1;
      const moving = draft.steps[i];
      draft.steps[i] = draft.steps[to];
      draft.steps[to] = moving;
      render();
      const sameButton = page.querySelector('[data-action="' + action + '"][data-i="' + to + '"]');
      if (sameButton && !sameButton.disabled) sameButton.focus();
    }
    if (action === "choose-photo") {
      choosingFor = "photo";
      openFilePicker("image/*");
    }
    if (action === "remove-photo") {
      draft.photo = "";
      render();
    }
    if (action === "choose-step-media") {
      choosingFor = i;
      openFilePicker("image/*,video/*");
    }
    if (action === "remove-step-media") {
      draft.steps[i].media = null;
      render();
    }
  });

  function focusLast(selector) {
    const boxes = page.querySelectorAll(selector);
    if (boxes.length > 0) boxes[boxes.length - 1].focus();
  }

  /* ---------- Pictures and videos ---------- */

  function openFilePicker(accept) {
    const picker = document.getElementById("file-picker");
    picker.value = ""; // so picking the same file twice still works
    picker.accept = accept;
    picker.click();
  }

  function useChosenFile(file) {
    if (file.type.startsWith("video/")) {
      // Videos are too big to keep in the browser's storage, so we store
      // where the file lives instead: the "media" folder next to index.html.
      // (When the site goes online, this becomes a real upload.)
      if (typeof choosingFor === "number") {
        draft.steps[choosingFor].media = { type: "video", src: "media/" + file.name };
        render();
      }
      return;
    }

    // Pictures are shrunk and kept inside the recipe itself.
    shrinkPicture(file, function (pictureData) {
      if (choosingFor === "photo") {
        draft.photo = pictureData;
      } else {
        draft.steps[choosingFor].media = { type: "image", src: pictureData };
      }
      render();
    });
  }

  // Makes a picture at most 1200 pixels wide or tall, saved as a JPEG.
  // Phone photos are huge, and the browser's storage is small.
  function shrinkPicture(file, whenDone) {
    const reader = new FileReader();
    reader.onload = function () {
      const picture = new Image();
      picture.onload = function () {
        const biggest = 1200;
        const scale = Math.min(1, biggest / Math.max(picture.width, picture.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(picture.width * scale);
        canvas.height = Math.round(picture.height * scale);
        canvas.getContext("2d").drawImage(picture, 0, 0, canvas.width, canvas.height);
        whenDone(canvas.toDataURL("image/jpeg", 0.82));
      };
      picture.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  /* ---------- Save, Cancel, Delete ---------- */

  function save() {
    if (draft.name.trim() === "") {
      showMessage("Give the recipe a name first.");
      page.querySelector('[data-field="name"]').focus();
      return;
    }

    // Leave out empty ingredient rows and empty steps.
    draft.name = draft.name.trim();
    draft.ingredients = draft.ingredients.filter(function (ingredient) {
      return ingredient.amount.trim() !== "" || ingredient.item.trim() !== "";
    });
    draft.steps = draft.steps.filter(function (step) {
      return step.title.trim() !== "" || step.text.trim() !== "" || step.media;
    });

    if (isNew) {
      draft.id = makeId(draft.name, data);
      data.recipes.push(draft);
      findPerson(data, data.me).recipes.push(draft.id); // new recipes go at the end of your list
    } else {
      const index = data.recipes.findIndex(function (r) { return r.id === draft.id; });
      data.recipes[index] = draft;
    }

    if (saveData(data)) {
      window.location.href = "recipe.html?id=" + encodeURIComponent(draft.id);
    }
  }

  function leave() {
    if (isNew) {
      window.location.href = "profile.html?id=" + encodeURIComponent(data.me);
    } else {
      window.location.href = "recipe.html?id=" + encodeURIComponent(recipe.id);
    }
  }

  function deleteRecipe() {
    if (!confirm('Delete "' + recipe.name + '"? This can\'t be undone.')) return;
    data.recipes = data.recipes.filter(function (r) { return r.id !== recipe.id; });
    const owner = findPerson(data, recipe.owner);
    owner.recipes = owner.recipes.filter(function (id) { return id !== recipe.id; });
    saveData(data);
    window.location.href = "profile.html?id=" + encodeURIComponent(owner.id);
  }

  function showMessage(text) {
    document.getElementById("save-message").textContent = text;
  }

  render();
}

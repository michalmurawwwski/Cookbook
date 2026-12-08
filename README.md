# Cookbook

A place to keep your recipes under your name and send friends a link to them.

## Opening it

No installing needed. Double-click **index.html** and it opens in your browser.

- **Home page** (`index.html`): one Search box, your recently opened people and recipes, and "See everyone".
- **Profile page** (`profile.html?id=michal`): someone's recipes. On your own page you can add recipes and arrange their order.
- **Recipe page** (`recipe.html?id=pierogi`): ingredients, dish photo, steps with pictures and videos.
- **Editing**: on your own recipe press "Edit this recipe". You edit right on the page, then press Save.

## Where things are

```
index.html        home page
people.html       "See everyone"
profile.html      one person's recipes
recipe.html       one recipe (also used for editing and new recipes)
css/style.css     how everything looks
js/sample-data.js the recipes the cookbook starts with, and how the data is shaped
js/store.js       loading, saving and small helpers every page uses
js/search.js      what the Search box matches
js/home.js        home page code
js/profile.js     profile page code (including Arrange)
js/recipe.js      showing a recipe
js/editor.js      editing a recipe on the page
js/recipe-start.js decides whether recipe.html shows or edits
media/            put recipe videos here
```

Each page is plain HTML. Its `<script>` tags load the JavaScript files in
order: first the data, then the helpers, then that page's own code.

## Good to know (for now)

- Your changes are saved in this browser on this computer (`localStorage`).
  Another browser or computer starts from the sample recipes. This changes when the site goes online.
- "Me" is set at the top of `js/sample-data.js` (`me: "michal"`). Only that person can edit and arrange.
- To start fresh with the sample recipes, open the browser's developer tools
  (F12), go to the Console, and type `localStorage.clear()`.
- Pictures are shrunk before saving, because browser storage is small (about 5 MB).
  Videos stay as files in the `media` folder.

## Later

- Put it online so links work for friends
- A phone version

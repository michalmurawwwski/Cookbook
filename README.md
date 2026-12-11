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

## On your phone (as an app)

The cookbook can be installed on a phone with its own icon, and it opens
even without internet. For that it has to be online at a real `https://`
address. GitHub Pages does this for free, straight from this repository.

**Once, on your computer: turn on GitHub Pages**

1. Open the repository on github.com and click **Settings**.
2. In the left menu click **Pages**.
3. Under "Build and deployment", set Source to **Deploy from a branch**,
   Branch to **main**, folder **/ (root)**, and press **Save**.
4. Wait a minute or two, then refresh. The page shows the address, which will be
   https://michalmurawwwski.github.io/Cookbook/

**iPhone**

1. Open that address in **Safari** (it has to be Safari).
2. Tap the **Share** button (the square with an arrow pointing up).
3. Scroll down and tap **Add to Home Screen**, then **Add**.

**Android**

1. Open that address in **Chrome**.
2. Tap the **⋮** menu at the top right.
3. Tap **Install app** (on some phones it says **Add to Home screen**), then **Install**.

The Cookbook icon is now on your home screen. Open it once while online;
after that it works offline too.

**Files that make it an app**

```
manifest.webmanifest  the app's name, icon and colours
icons/                the app icon in the sizes phones ask for (icon.svg is the original)
sw.js                 the service worker: saves the files so the app works offline
js/app.js             starts sw.js (every page loads it)
```

When you change any file, also change `CACHE_NAME` in `sw.js`
(`cookbook-v1` to `cookbook-v2`, and so on) so phones pick up the new version.

**Good to know**

- The phone keeps its own copy of the recipes, just like a second browser does.
  Recipes you add on your computer don't appear on the phone, and the other way
  round. Sharing between devices and friends needs a server, which is the next step.
- Videos only play if the file is in the `media` folder of the repository.

## Later

- A server, so recipes are the same everywhere and links work for friends
- A proper phone layout

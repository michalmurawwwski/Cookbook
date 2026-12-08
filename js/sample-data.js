/*
  sample-data.js — the recipes the cookbook starts with.

  This file is only used the very first time you open the cookbook.
  After that, everything (including your edits) is saved in the
  browser's own storage (localStorage). See store.js.

  How the data is shaped:

  SAMPLE_DATA = {
    me: "michal",            // the id of the person using this computer.
                             // Only "me" can edit and arrange recipes.
    people: [
      {
        id: "michal",        // short id used in links (profile.html?id=michal)
        name: "Michal",      // shown on the page
        about: "...",        // one line under the name
        recipes: ["id", ...] // this person's recipes, in the order friends see them
      }
    ],
    recipes: [
      {
        id: "pierogi",
        owner: "michal",     // whose recipe it is (a person id)
        name: "Grandma's Pierogi",
        photo: "",           // picture of the finished dish ("" = none)
        totalMinutes: 90,
        ingredients: [ { amount: "3 cups", item: "flour" } ],
        steps: [
          {
            title: "Make the dough",
            text: "Mix flour and ...",
            media: null,     // or { type: "image" or "video", src: "..." }
            place: "right"   // where the picture goes: "right", "left" or "below"
          }
        ]
      }
    ]
  }
*/

const SAMPLE_DATA = {
  me: "michal",

  people: [
    {
      id: "michal",
      name: "Michal",
      about: "Recipes I make at home.",
      recipes: ["pierogi", "tomato-soup", "banana-bread"]
    },
    {
      id: "zofia",
      name: "Babcia Zofia",
      about: "Family recipes, written down at last.",
      recipes: ["bigos", "apple-cake"]
    },
    {
      id: "kasia",
      name: "Kasia",
      about: "Quick weeknight dinners.",
      recipes: ["pasta-lemon"]
    },
    {
      id: "tomek",
      name: "Tomek",
      about: "Mostly breakfast.",
      recipes: ["shakshuka"]
    }
  ],

  recipes: [
    {
      id: "pierogi",
      owner: "michal",
      name: "Grandma's Pierogi",
      photo: "",
      totalMinutes: 90,
      ingredients: [
        { amount: "3 cups", item: "all-purpose flour" },
        { amount: "1", item: "egg" },
        { amount: "1 cup", item: "warm water" },
        { amount: "2 tbsp", item: "butter, melted" },
        { amount: "1 tsp", item: "salt" },
        { amount: "4", item: "potatoes, peeled" },
        { amount: "1 cup", item: "farmer's cheese" },
        { amount: "2", item: "onions, sliced" }
      ],
      steps: [
        {
          title: "Make the dough",
          text: "Mix flour and salt. Add egg, water and melted butter. Knead for 8 minutes until smooth, then cover and rest 30 minutes.",
          media: null,
          place: "right"
        },
        {
          title: "Make the filling",
          text: "Boil potatoes until soft. Mash with farmer's cheese, half the onions (fried) and salt to taste. Let cool.",
          media: null,
          place: "right"
        },
        {
          title: "Roll and cut",
          text: "Roll dough thin, about 2 mm. Cut circles with a glass.",
          media: null,
          place: "right"
        },
        {
          title: "Fill and pinch",
          text: "Put a spoonful of filling in each circle. Fold in half and pinch the edges firmly so they don't open when boiling.",
          media: null,
          place: "right"
        },
        {
          title: "Boil and fry",
          text: "Boil in salted water until they float, plus 1 minute. Fry in butter with the rest of the onions until golden.",
          media: null,
          place: "right"
        }
      ]
    },
    {
      id: "tomato-soup",
      owner: "michal",
      name: "Tomato Soup",
      photo: "",
      totalMinutes: 40,
      ingredients: [
        { amount: "2 tbsp", item: "olive oil" },
        { amount: "1", item: "onion, chopped" },
        { amount: "2 cloves", item: "garlic" },
        { amount: "800 g", item: "canned tomatoes" },
        { amount: "2 cups", item: "stock" },
        { amount: "1/2 cup", item: "cream" }
      ],
      steps: [
        { title: "Soften the onion", text: "Cook onion and garlic in the oil on low heat for 10 minutes.", media: null, place: "right" },
        { title: "Simmer", text: "Add tomatoes and stock. Simmer 20 minutes.", media: null, place: "right" },
        { title: "Blend", text: "Blend until smooth, stir in the cream, and season with salt and pepper.", media: null, place: "right" }
      ]
    },
    {
      id: "banana-bread",
      owner: "michal",
      name: "Banana Bread",
      photo: "",
      totalMinutes: 75,
      ingredients: [
        { amount: "3", item: "very ripe bananas" },
        { amount: "80 g", item: "butter, melted" },
        { amount: "150 g", item: "sugar" },
        { amount: "1", item: "egg" },
        { amount: "1 tsp", item: "baking soda" },
        { amount: "190 g", item: "flour" }
      ],
      steps: [
        { title: "Mash", text: "Heat the oven to 175°C. Mash the bananas in a bowl and stir in the butter.", media: null, place: "right" },
        { title: "Mix", text: "Stir in sugar, egg and baking soda, then the flour. Don't overmix.", media: null, place: "right" },
        { title: "Bake", text: "Pour into a buttered loaf tin and bake about 60 minutes.", media: null, place: "right" }
      ]
    },
    {
      id: "bigos",
      owner: "zofia",
      name: "Bigos",
      photo: "",
      totalMinutes: 180,
      ingredients: [
        { amount: "1 kg", item: "sauerkraut" },
        { amount: "500 g", item: "fresh cabbage" },
        { amount: "500 g", item: "pork shoulder" },
        { amount: "300 g", item: "kielbasa" },
        { amount: "10", item: "dried mushrooms" },
        { amount: "2", item: "bay leaves" }
      ],
      steps: [
        { title: "Soak the mushrooms", text: "Cover the mushrooms with hot water and leave for 30 minutes.", media: null, place: "right" },
        { title: "Brown the meat", text: "Cut pork and kielbasa into pieces and brown in a big pot.", media: null, place: "right" },
        { title: "Cook slowly", text: "Add both cabbages, mushrooms with their water, and bay leaves. Cook on low for at least 2 hours, stirring now and then.", media: null, place: "right" }
      ]
    },
    {
      id: "apple-cake",
      owner: "zofia",
      name: "Apple Cake (Szarlotka)",
      photo: "",
      totalMinutes: 100,
      ingredients: [
        { amount: "300 g", item: "flour" },
        { amount: "200 g", item: "cold butter" },
        { amount: "100 g", item: "sugar" },
        { amount: "2", item: "egg yolks" },
        { amount: "1.5 kg", item: "apples" },
        { amount: "1 tsp", item: "cinnamon" }
      ],
      steps: [
        { title: "Make the pastry", text: "Rub butter into flour and sugar, add the yolks and bring together. Chill 30 minutes.", media: null, place: "right" },
        { title: "Apples", text: "Grate the apples, squeeze out some juice, mix with cinnamon.", media: null, place: "right" },
        { title: "Bake", text: "Press half the pastry into a tin, add apples, grate the rest of the pastry on top. Bake 50 minutes at 180°C.", media: null, place: "right" }
      ]
    },
    {
      id: "pasta-lemon",
      owner: "kasia",
      name: "Lemon Pasta",
      photo: "",
      totalMinutes: 20,
      ingredients: [
        { amount: "250 g", item: "spaghetti" },
        { amount: "1", item: "lemon" },
        { amount: "40 g", item: "butter" },
        { amount: "50 g", item: "parmesan" }
      ],
      steps: [
        { title: "Cook pasta", text: "Cook spaghetti in salted water. Keep a cup of the water.", media: null, place: "right" },
        { title: "Make it saucy", text: "Toss pasta with butter, lemon zest and juice, parmesan and a splash of pasta water until glossy.", media: null, place: "right" }
      ]
    },
    {
      id: "shakshuka",
      owner: "tomek",
      name: "Shakshuka",
      photo: "",
      totalMinutes: 30,
      ingredients: [
        { amount: "1", item: "onion" },
        { amount: "1", item: "red pepper" },
        { amount: "400 g", item: "canned tomatoes" },
        { amount: "1 tsp", item: "cumin" },
        { amount: "4", item: "eggs" }
      ],
      steps: [
        { title: "Make the sauce", text: "Fry onion and pepper until soft, add cumin and tomatoes, simmer 10 minutes.", media: null, place: "right" },
        { title: "Add the eggs", text: "Make 4 hollows, crack in the eggs, cover and cook until the whites set.", media: null, place: "right" }
      ]
    }
  ]
};

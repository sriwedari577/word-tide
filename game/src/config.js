// Round themes, tide lengths and tuning for WORD TIDE. One job: the numbers
// and theme word sets the rest of the game reads. Nothing here touches the DOM.
export const ROUNDS = [
  {
    name: 'SEA',
    label: 'Round 1 · SEA',
    seconds: 60,
    blurb: 'Words of the sea score DOUBLE.',
    themeWords: ['WAVE', 'TIDE', 'CORAL', 'SHELL', 'SAND', 'OCEAN', 'SHARK', 'PEARL', 'REEF', 'SAIL', 'BOAT', 'FISH', 'CRAB', 'DEEP', 'SURF', 'FOAM', 'GULL', 'DIVE', 'SHORE', 'BEACH', 'WHALE', 'SEAL', 'KELP', 'COAST', 'ANCHOR', 'HARBOR', 'ISLAND', 'LAGOON'],
  },
  {
    name: 'KITCHEN',
    label: 'Round 2 · KITCHEN',
    seconds: 55,
    blurb: 'Words of the kitchen score DOUBLE.',
    themeWords: ['BREAD', 'OVEN', 'PLATE', 'SPICE', 'SUGAR', 'SALT', 'SOUP', 'CAKE', 'FORK', 'KNIFE', 'HERB', 'BASIL', 'HONEY', 'LEMON', 'PASTA', 'ROAST', 'STEAM', 'TASTE', 'CHEF', 'MENU', 'RECIPE', 'BUTTER', 'GARLIC', 'PEPPER', 'ONION', 'CARROT', 'POTATO', 'TOMATO', 'PANTRY', 'APRON', 'STOVE', 'BOWL', 'DISH', 'MEAL', 'SNACK', 'FEAST', 'SAUCE', 'CRUST', 'DOUGH', 'YEAST', 'GRILL', 'BAKE', 'BOIL', 'CHOP', 'STIR'],
  },
  {
    name: 'SKY',
    label: 'Round 3 · SKY',
    seconds: 50,
    blurb: 'Words of the sky score DOUBLE.',
    themeWords: ['CLOUD', 'STAR', 'MOON', 'RAIN', 'WIND', 'STORM', 'EAGLE', 'COMET', 'SOLAR', 'LUNAR', 'DAWN', 'DUSK', 'BIRD', 'KITE', 'FALCON', 'ROBIN', 'SPARROW', 'THUNDER', 'RAINBOW', 'SNOW', 'HAIL', 'FROST', 'MIST', 'FOG', 'SKY', 'FLY', 'WING', 'FEATHER', 'NEST', 'ORBIT', 'PLANET', 'GALAXY', 'COSMOS', 'METEOR', 'AURORA', 'ZENITH', 'HORIZON', 'TWILIGHT', 'BREEZE', 'GALE'],
  },
];

/** Tide and tile tuning. */
export const TIDE = {
  maxTiles: 14,
  spawnEveryMs: 1100,
  sinkAfterMs: 14000,
  driftPxPerSec: 26,
  trayMax: 8,
  minWord: 3,
  surgeSeconds: 5,
  themeLetterChance: 0.6,
};

/** Letters the tide falls back on when it is not carrying a theme letter. */
export const COMMON_LETTERS = 'ETARIONSLCUDPMHGBFYWKVXZJQ';

// The word list WORD TIDE validates against, and the validation itself.
// One job: know which strings are words. Curated common English words only;
// every theme word in config.js is in this list (checked by the local test
// in the builder's play-through). No network, no dictionary download.
export const WORDS = [
  'ANCHOR', 'ANT', 'APE', 'APPLE', 'APRON', 'ATE', 'AURORA', 'BAKE', 'BALL', 'BANANA', 'BASIL', 'BAT', 'BEACH', 'BEAR', 'BED', 'BEE', 'BELL', 'BERRY', 'BEST', 'BIG', 'BIRD', 'BIRDS', 'BLACK', 'BLUE', 'BOAT', 'BOATS', 'BOIL', 'BOOK', 'BOWL', 'BOX', 'BRAVE', 'BREAD', 'BREEZE', 'BRIDGE', 'BRIGHT', 'BUS', 'BUTTER', 'CAKE', 'CALM', 'CANDLE', 'CAR', 'CARROT', 'CASTLE', 'CAT', 'CHAIR', 'CHARM', 'CHEF', 'CHERRY', 'CHOP', 'CITY', 'CLEAN', 'CLOCK', 'CLOUD', 'CLOUDS', 'COAST', 'COAT', 'COLD', 'COMET', 'COOK', 'COOL', 'CORAL', 'COSMOS', 'COUNTRY', 'COW', 'CRAB', 'CRUST', 'CUP', 'DANCE', 'DARK', 'DAWN', 'DAY', 'DEEP', 'DEER', 'DESERT', 'DISH', 'DIVE', 'DOG', 'DOOR', 'DOT', 'DOUGH', 'DRAGON', 'DREAM', 'DRESS', 'DUCK', 'DUSK', 'EAGLE', 'EAR', 'EARTH', 'EAT', 'EGG', 'EGGS', 'ELEPHANT', 'EVENING', 'EYE', 'FACE', 'FALCON', 'FAMILY', 'FAR', 'FARM', 'FAST', 'FEAST', 'FEATHER', 'FIELD', 'FIRE', 'FISH', 'FLOWER', 'FLY', 'FOAM', 'FOG', 'FOOT', 'FOREST', 'FORK', 'FOX', 'FRIEND', 'FROG', 'FROST', 'FRY', 'FUN', 'GALAXY', 'GALE', 'GAME', 'GARDEN', 'GARLIC', 'GIFT', 'GIRL', 'GLASS', 'GLOVE', 'GOAL', 'GOAT', 'GOLD', 'GOOD', 'GRAPE', 'GRASS', 'GREEN', 'GRILL', 'GULL', 'HAIL', 'HAIR', 'HAND', 'HAPPY', 'HARBOR', 'HARD', 'HAT', 'HEAD', 'HEART', 'HEN', 'HERB', 'HERO', 'HIGH', 'HILL', 'HOME', 'HONEY', 'HOP', 'HOPE', 'HORIZON', 'HORSE', 'HOT', 'HOUSE', 'IDEA', 'ISLAND', 'JOY', 'JUMP', 'JUNGLE', 'KELP', 'KEY', 'KIND', 'KING', 'KITE', 'KNIFE', 'KNIGHT', 'LAGOON', 'LAKE', 'LAUGH', 'LEAF', 'LEMON', 'LETTER', 'LIGHT', 'LION', 'LOCK', 'LOG', 'LONG', 'LOVE', 'LOW', 'LUCKY', 'LUNAR', 'MAGIC', 'MEADOW', 'MEAL', 'MEAT', 'MELON', 'MENU', 'METEOR', 'MILK', 'MIRROR', 'MIST', 'MIX', 'MONKEY', 'MOON', 'MORNING', 'MOUNTAIN', 'MOUSE', 'MOVIE', 'MUSIC', 'MYSTERY', 'NEAR', 'NEST', 'NEW', 'NIGHT', 'NOSE', 'OCEAN', 'OLD', 'ONION', 'ORANGE', 'ORBIT', 'OVEN', 'OWL', 'PAN', 'PANTRY', 'PAPER', 'PARK', 'PASTA', 'PEA', 'PEACE', 'PEACH', 'PEAR', 'PEARL', 'PEN', 'PENCIL', 'PEPPER', 'PHOTO', 'PICTURE', 'PIE', 'PIG', 'PIRATE', 'PLAN', 'PLANET', 'PLATE', 'PLAY', 'PLUM', 'POEM', 'POND', 'POOR', 'POT', 'POTATO', 'PRINCE', 'PURPLE', 'PUZZLE', 'QUEEN', 'QUESTION', 'QUICK', 'QUIET', 'RABBIT', 'RADIO', 'RAIN', 'RAINBOW', 'RAT', 'READ', 'RECIPE', 'RED', 'REEF', 'RICE', 'RICH', 'RIDDLE', 'RING', 'RIVER', 'ROAD', 'ROAST', 'ROBIN', 'ROBOT', 'ROCK', 'ROCKET', 'ROUND', 'RUN', 'SAIL', 'SALT', 'SAND', 'SAUCE', 'SCARF', 'SCHOOL', 'SEA', 'SEAL', 'SEAWEED', 'SECRET', 'SHARK', 'SHELL', 'SHELLS', 'SHINY', 'SHIP', 'SHIRT', 'SHOE', 'SHORE', 'SHORT', 'SILVER', 'SING', 'SKY', 'SLEEP', 'SLOW', 'SMALL', 'SMART', 'SMILE', 'SNACK', 'SNAKE', 'SNOW', 'SOCK', 'SOFT', 'SOLAR', 'SONG', 'SOUP', 'SPARROW', 'SPICE', 'SPIDER', 'SPOON', 'SQUARE', 'STAR', 'STARS', 'STEAM', 'STIR', 'STONE', 'STORM', 'STORY', 'STOVE', 'STREAM', 'STRONG', 'SUGAR', 'SUN', 'SURF', 'SWIM', 'TABLE', 'TALE', 'TALL', 'TASTE', 'TEA', 'THUNDER', 'TIDE', 'TIGER', 'TIME', 'TOAST', 'TOMATO', 'TOP', 'TOWN', 'TOY', 'TRAIN', 'TRAVEL', 'TREASURE', 'TREE', 'TURTLE', 'TWILIGHT', 'VALLEY', 'VOYAGE', 'WALK', 'WARM', 'WATER', 'WAVE', 'WAVES', 'WEAK', 'WEEK', 'WHALE', 'WHITE', 'WIDE', 'WIND', 'WINDOW', 'WING', 'WISH', 'WIZARD', 'WOLF', 'WONDER', 'WOOD', 'WORD', 'WORDS', 'WORK', 'WORLD', 'YEAR', 'YEAST', 'YELLOW', 'YOUNG', 'ZENITH',
];

const WORD_SET = new Set(WORDS);

/** True when `word` (any case) is a known word of at least 3 letters. */
export function isWord(word) {
  if (typeof word !== 'string') return false;
  const clean = word.trim().toUpperCase();
  return clean.length >= 3 && WORD_SET.has(clean);
}

/** True when `word` is one of the current round's theme words. */
export function isThemeWord(word, themeWords) {
  return themeWords.includes(word.trim().toUpperCase());
}

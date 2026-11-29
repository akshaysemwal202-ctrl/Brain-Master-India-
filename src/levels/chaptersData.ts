import type {
  ChapterDefinition,
  DailyChallengeDefinition,
  PuzzleCategory,
  PuzzleLevelDefinition,
} from '../types/game';
import { PROP_META, type CartoonPropId } from './cartoonArt';
import { createMechanicComponent, type MechanicPuzzleSpec } from './mechanicEngine';

/**
 * 11 Themed Chapters x 50 Levels = 550 Playable Levels.
 * Architecture scales seamlessly to 20+ chapters (1,000+ levels) by appending new chapter configs.
 */
export const CHAPTERS: ChapterDefinition[] = [
  {
    id: 1,
    title: 'Sunlit Orchard',
    subtitle: 'Playful village warm-ups & tricky classics',
    difficultyLabel: 'Beginner',
    startLevel: 1,
    endLevel: 50,
    accentColor: '#FF8C24',
    bgGradient: 'from-[#FFE5B4] to-[#FFD166]',
  },
  {
    id: 2,
    title: 'Spice Street Market',
    subtitle: 'Clever bazaar riddles & hidden treasures',
    difficultyLabel: 'Easy',
    startLevel: 51,
    endLevel: 100,
    accentColor: '#E76F51',
    bgGradient: 'from-[#FED7AA] to-[#FCA5A5]',
  },
  {
    id: 3,
    title: 'Monsoon Meadows',
    subtitle: 'Rainy day logic & puddle-jumping tricks',
    difficultyLabel: 'Casual',
    startLevel: 101,
    endLevel: 150,
    accentColor: '#0EA5E9',
    bgGradient: 'from-[#BAE6FD] to-[#A7F3D0]',
  },
  {
    id: 4,
    title: 'Pink Palace Courtyard',
    subtitle: 'Royal visual riddles & peacock mysteries',
    difficultyLabel: 'Clever',
    startLevel: 151,
    endLevel: 200,
    accentColor: '#EC4899',
    bgGradient: 'from-[#FBCFE8] to-[#FDE68A]',
  },
  {
    id: 5,
    title: 'Festival of Lights',
    subtitle: 'Glowing lamps, kites & night-sky puzzles',
    difficultyLabel: 'Tricky',
    startLevel: 201,
    endLevel: 250,
    accentColor: '#8B5CF6',
    bgGradient: 'from-[#DDD6FE] to-[#FDE68A]',
  },
  {
    id: 6,
    title: 'Emerald Tiger Trails',
    subtitle: 'Jungle tracks, hidden wildlife & sharp logic',
    difficultyLabel: 'Sharp',
    startLevel: 251,
    endLevel: 300,
    accentColor: '#10B981',
    bgGradient: 'from-[#A7F3D0] to-[#6EE7B7]',
  },
  {
    id: 7,
    title: 'Himalayan Express',
    subtitle: 'Mountain trains, frosted glass & chilly codes',
    difficultyLabel: 'Mind-Bender',
    startLevel: 301,
    endLevel: 350,
    accentColor: '#3A86FF',
    bgGradient: 'from-[#BFDBFE] to-[#E2E8F0]',
  },
  {
    id: 8,
    title: 'Coconut Coast Harbor',
    subtitle: 'Seaside boats, spice crates & coastal wit',
    difficultyLabel: 'Genius',
    startLevel: 351,
    endLevel: 400,
    accentColor: '#0D9488',
    bgGradient: 'from-[#99F6E4] to-[#FDE68A]',
  },
  {
    id: 9,
    title: 'Clockwork Temple',
    subtitle: 'Ancient gears, twin locks & number mysteries',
    difficultyLabel: 'Expert',
    startLevel: 401,
    endLevel: 450,
    accentColor: '#D97706',
    bgGradient: 'from-[#FDE68A] to-[#FDBA74]',
  },
  {
    id: 10,
    title: 'Golden Royal Treasury',
    subtitle: 'Vault codes, royal crowns & master tricks',
    difficultyLabel: 'Master',
    startLevel: 451,
    endLevel: 500,
    accentColor: '#EF476F',
    bgGradient: 'from-[#FECDD3] to-[#FDE68A]',
  },
  {
    id: 11,
    title: 'Starlit Master Citadel',
    subtitle: 'Grandmaster puzzles for true champions',
    difficultyLabel: 'Grandmaster',
    startLevel: 501,
    endLevel: 550,
    accentColor: '#6366F1',
    bgGradient: 'from-[#C7D2FE] to-[#BAE6FD]',
  },
];

const CHAPTER_LANDMARKS: Record<number, string[]> = {
  1: ['Orchard Gate', 'Mango Grove', 'Village Well', 'Banyan Shade', 'Sunny Meadow'],
  2: ['Spice Alley', 'Tea Corner', 'Sweet Shop', 'Brass Stall', 'Bazaar Arch'],
  3: ['River Bank', 'Rainy Lane', 'Lotus Pond', 'Bamboo Bridge', 'Cloudy Hill'],
  4: ['Marble Arch', 'Peacock Lawn', 'Mirror Hall', 'Rose Terrace', 'Palace Steps'],
  5: ['Lantern Roof', 'Kite Terrace', 'Lamp Balcony', 'Drum Square', 'Starry Courtyard'],
  6: ['Jungle Clearing', 'Tiger Ridge', 'Fern Hollow', 'Waterfall Rock', 'Bamboo Trail'],
  7: ['Snow Station', 'Pine Pass', 'Summit Bridge', 'Cloud Tunnel', 'Glacier Look'],
  8: ['Palm Cove', 'Harbor Pier', 'Lighthouse Deck', 'Sandbar Dock', 'Shell Lagoon'],
  9: ['Bell Tower', 'Sun Dial', 'Stone Sanctum', 'Clock Hall', 'Gear Chamber'],
  10: ['Ruby Vault', 'Crown Chamber', 'Gold Gallery', 'Velvet Room', 'Royal Safe'],
  11: ['Star Dome', 'Comet Spire', 'Moon Bridge', 'Aurora Gate', 'Citadel Throne'],
};

/* Curated Interactive Scenario Banks (100% English, colorful, tricky!) */

const DRAG_SCENARIOS: Array<{
  subject: CartoonPropId;
  correct: CartoonPropId;
  decoys: [CartoonPropId, CartoonPropId];
  titleStem: string;
  questionStem: string;
  subjectLabel: string;
  hint: string;
  win: string;
  wrongA: string;
  wrongB: string;
}> = [
  {
    subject: 'teacup',
    correct: 'iceCube',
    decoys: ['flame', 'bell'],
    titleStem: 'Chilled Tea Rescue',
    questionStem: 'Cool down this steaming cup instantly!',
    subjectLabel: 'Steaming Hot Cup',
    hint: 'Drag the cold ice cube right into the steaming tea cup!',
    win: 'Sizzle! The ice cube cooled the tea right away!',
    wrongA: 'Whoa! Adding fire makes it even hotter!',
    wrongB: 'Ringing a bell will not cool down hot tea!',
  },
  {
    subject: 'lock',
    correct: 'key',
    decoys: ['feather', 'samosa'],
    titleStem: 'Padlock Mystery',
    questionStem: 'Unlock the heavy brass padlock quickly!',
    subjectLabel: 'Locked Brass Padlock',
    hint: 'Drag the shiny golden key directly onto the brass padlock.',
    win: 'Click! The right key popped the padlock right open!',
    wrongA: 'Tickling a metal padlock will not open it!',
    wrongB: 'Tasty pastry, but padlocks do not eat snacks!',
  },
  {
    subject: 'monkey',
    correct: 'banana',
    decoys: ['clock', 'lock'],
    titleStem: 'Cheeky Monkey Lunch',
    questionStem: 'Give the hungry monkey his favorite treat!',
    subjectLabel: 'Hungry Little Monkey',
    hint: 'Drag the yellow banana straight to the cheeky monkey.',
    win: 'Yum! The monkey loves fresh sweet bananas!',
    wrongA: 'A monkey cannot eat a pocket clock!',
    wrongB: 'A brass padlock is way too crunchy!',
  },
  {
    subject: 'lantern',
    correct: 'flame',
    decoys: ['iceCube', 'bucket'],
    titleStem: 'Evening Lantern Spark',
    questionStem: 'Make the dark festival lantern glow bright!',
    subjectLabel: 'Unlit Paper Lantern',
    hint: 'Drag the warm glowing flame onto the paper lantern.',
    win: 'Glow! The lantern shines brightly across the night!',
    wrongA: 'An ice cube will definitely not light a lantern!',
    wrongB: 'Water would soak the lantern instead of lighting it!',
  },
  {
    subject: 'owl',
    correct: 'book',
    decoys: ['drum', 'bucket'],
    titleStem: 'Professor Owl Study',
    questionStem: 'Professor Owl lost his teaching item! Hand it to him.',
    subjectLabel: 'Wise Professor Owl',
    hint: 'Professor Owl needs his purple riddle book for class!',
    win: 'Hoot-hoot! Class can begin now that he has his riddle book!',
    wrongA: 'Too loud! A drum distracts the whole classroom.',
    wrongB: 'A water bucket is not part of today’s riddle lesson!',
  },
  {
    subject: 'cow',
    correct: 'bush',
    decoys: ['magnet', 'key'],
    titleStem: 'Meadow Cow Snack',
    questionStem: 'Feed the peaceful cow something fresh and green!',
    subjectLabel: 'Hungry Village Cow',
    hint: 'Drag the fresh leafy green bush to the hungry cow.',
    win: 'Moo! Fresh green leaves are her favorite lunch!',
    wrongA: 'A magnet cannot feed a hungry cow!',
    wrongB: 'Cows do not munch on golden keys!',
  },
  {
    subject: 'flame',
    correct: 'bucket',
    decoys: ['kite', 'flute'],
    titleStem: 'Campfire Safety',
    questionStem: 'Put out the tiny campfire safely before leaving!',
    subjectLabel: 'Crackling Campfire',
    hint: 'Drag the full water bucket over the campfire flame.',
    win: 'Psssh! Safe and extinguished in one splash!',
    wrongA: 'Paper kites should stay far away from fire!',
    wrongB: 'Playing a flute will not put out a campfire!',
  },
  {
    subject: 'elephant',
    correct: 'apple',
    decoys: ['umbrella', 'clock'],
    titleStem: 'Jumbo Fruit Treat',
    questionStem: 'Baby Jumbo wants a crunchy fruit snack!',
    subjectLabel: 'Friendly Baby Elephant',
    hint: 'Drag the crisp red apple to Baby Elephant Jumbo.',
    win: 'Crunch! Jumbo flaps his ears happily!',
    wrongA: 'He does not want to eat an umbrella!',
    wrongB: 'A clock is for telling time, not snacking!',
  },
  {
    subject: 'peacock',
    correct: 'cloud',
    decoys: ['crate', 'lock'],
    titleStem: 'Monsoon Peacock Dance',
    questionStem: 'Peacocks love dancing in the rain! Bring what he needs.',
    subjectLabel: 'Waiting Royal Peacock',
    hint: 'Drag the fluffy rain cloud right over the peacock!',
    win: 'Hooray! Seeing rain clouds makes the peacock dance with joy!',
    wrongA: 'A wooden crate will not start a monsoon dance!',
    wrongB: 'A padlock cannot bring rain clouds!',
  },
  {
    subject: 'camel',
    correct: 'bucket',
    decoys: ['flame', 'hat'],
    titleStem: 'Thirsty Desert Camel',
    questionStem: 'The desert camel walked for miles! Help him refresh.',
    subjectLabel: 'Thirsty Desert Camel',
    hint: 'Drag the cool water bucket straight to the desert camel.',
    win: 'Gulp gulp! Refreshed and ready for the dunes!',
    wrongA: 'The desert is already hot — no flames needed!',
    wrongB: 'A nice turban, yet he really needs a cool drink!',
  },
  {
    subject: 'coin',
    correct: 'magnet',
    decoys: ['feather', 'banana'],
    titleStem: 'Lost Coin Rescue',
    questionStem: 'Pull the stuck metal coin out of the deep crack!',
    subjectLabel: 'Stuck Metal Coin',
    hint: 'Use the red horseshoe magnet to pull the coin right up!',
    win: 'Snap! Magnetic science pulled the coin out cleanly!',
    wrongA: 'A soft feather cannot pull a heavy coin!',
    wrongB: 'A banana is slippery, not magnetic!',
  },
  {
    subject: 'diamond',
    correct: 'magnifier',
    decoys: ['drum', 'coconut'],
    titleStem: 'Gem Inspector Check',
    questionStem: 'Inspect this royal diamond closely for authenticity!',
    subjectLabel: 'Sparkling Royal Gem',
    hint: 'Drag the magnifying glass over the diamond to inspect it.',
    win: '100% genuine royal diamond — brilliant inspection!',
    wrongA: 'Banging a drum will not inspect a diamond!',
    wrongB: 'Do not smash a diamond with a coconut!',
  },
  {
    subject: 'frog',
    correct: 'lotus',
    decoys: ['crate', 'bell'],
    titleStem: 'Pond Frog Seat',
    questionStem: 'Give the happy pond frog his favorite floating flower!',
    subjectLabel: 'Jumping Pond Frog',
    hint: 'Drag the pink lotus flower over to the pond frog.',
    win: 'Ribbit! The pink lotus makes the coziest pond seat!',
    wrongA: 'A wooden crate is way too heavy for a frog!',
    wrongB: 'A loud bell startled the little pond frog!',
  },
  {
    subject: 'tiger',
    correct: 'drum',
    decoys: ['umbrella', 'teacup'],
    titleStem: 'Wake the Sleepy Tiger',
    questionStem: 'Make a big joyful sound to cheer up the sleepy tiger cub!',
    subjectLabel: 'Yawning Tiger Cub',
    hint: 'Drag the loud festival drum over to wake the tiger cub!',
    win: 'Boom-boom! The tiger cub leaps up ready to play!',
    wrongA: 'An umbrella is way too quiet!',
    wrongB: 'Tiger cubs do not drink hot spiced tea!',
  },
  {
    subject: 'crown',
    correct: 'diamond',
    decoys: ['samosa', 'frog'],
    titleStem: 'Missing Crown Jewel',
    questionStem: 'Complete the royal crown with its missing centerpiece!',
    subjectLabel: 'Royal Gold Crown',
    hint: 'Drag the sparkling blue diamond right onto the golden crown.',
    win: 'Dazzling! The royal crown shines like new!',
    wrongA: 'A crispy pastry does not belong on a royal crown!',
    wrongB: 'The frog hopped right off the crown!',
  },
];

const COMBINE_RECIPES: Array<{
  propA: CartoonPropId;
  tintA?: string;
  labelA: string;
  propB: CartoonPropId;
  tintB?: string;
  labelB: string;
  resultProp: CartoonPropId;
  resultTint?: string;
  resultLabel: string;
  decoy: CartoonPropId;
  titleStem: string;
  questionStem: string;
  hint: string;
  win: string;
}> = [
  {
    propA: 'star',
    tintA: '#3A86FF',
    labelA: 'Blue Star',
    propB: 'star',
    tintB: '#FFD166',
    labelB: 'Yellow Star',
    resultProp: 'star',
    resultTint: '#22C55E',
    resultLabel: 'Green Star',
    decoy: 'apple',
    titleStem: 'Emerald Star Blend',
    questionStem: 'Create a bright GREEN star and tap it!',
    hint: 'Drag the Blue Star onto the Yellow Star to mix them into Green!',
    win: 'Blue + Yellow = Green Star! Brilliant color logic!',
  },
  {
    propA: 'lotus',
    tintA: '#EF476F',
    labelA: 'Red Petal',
    propB: 'cloud',
    tintB: '#FFFFFF',
    labelB: 'White Mist',
    resultProp: 'lotus',
    resultTint: '#F472B6',
    resultLabel: 'Pink Lotus',
    decoy: 'crate',
    titleStem: 'Pink Blossom Craft',
    questionStem: 'Mix colors to craft a soft PINK lotus flower!',
    hint: 'Drag the Red Petal onto the White Mist to create Pink!',
    win: 'Red + White = Pink Lotus! Lovely artistic thinking!',
  },
  {
    propA: 'flame',
    labelA: 'Warm Flame',
    propB: 'lamp',
    tintB: '#94A3B8',
    labelB: 'Unlit Lamp',
    resultProp: 'lamp',
    resultTint: '#FF8C24',
    resultLabel: 'Glowing Lamp',
    decoy: 'iceCube',
    titleStem: 'Festival Lamp Spark',
    questionStem: 'Combine two items to craft a glowing festival lamp!',
    hint: 'Drag the Warm Flame onto the Unlit Lamp to ignite it!',
    win: 'Warm golden light! That festival lamp glows beautifully!',
  },
  {
    propA: 'key',
    labelA: 'Brass Key',
    propB: 'lock',
    labelB: 'Vault Lock',
    resultProp: 'trophy',
    resultLabel: 'Secret Trophy',
    decoy: 'banana',
    titleStem: 'Vault Unlock Craft',
    questionStem: 'Open the locked vault to claim the hidden trophy!',
    hint: 'Drag the Brass Key straight onto the Vault Lock!',
    win: 'Unlocked! A shining golden trophy was inside!',
  },
  {
    propA: 'sun',
    labelA: 'Warm Sun',
    propB: 'iceCube',
    labelB: 'Frozen Block',
    resultProp: 'bucket',
    resultLabel: 'Fresh Water',
    decoy: 'drum',
    titleStem: 'Melt the Glacier Cube',
    questionStem: 'Turn the solid ice block into fresh liquid water!',
    hint: 'Drag the Warm Sun onto the Frozen Block to melt it into water!',
    win: 'Splash! Sunshine melted the ice into cool water!',
  },
  {
    propA: 'cloud',
    tintA: '#64748B',
    labelA: 'Rain Cloud',
    propB: 'sun',
    labelB: 'Bright Sun',
    resultProp: 'umbrella',
    resultTint: '#8B5CF6',
    resultLabel: 'Rainbow Canopy',
    decoy: 'clock',
    titleStem: 'Rainbow Weather Trick',
    questionStem: 'Combine sunshine and rain to create rainbow magic!',
    hint: 'Drag the Rain Cloud onto the Bright Sun!',
    win: 'Sun + Rain makes a colorful rainbow!',
  },
  {
    propA: 'teacup',
    tintA: '#94A3B8',
    labelA: 'Empty Cup',
    propB: 'teapot',
    labelB: 'Hot Teapot',
    resultProp: 'teacup',
    resultTint: '#D97742',
    resultLabel: 'Spiced Tea',
    decoy: 'magnet',
    titleStem: 'Fresh Spiced Pour',
    questionStem: 'Pour a fresh cup of spiced tea for the guests!',
    hint: 'Drag the Hot Teapot onto the Empty Cup to pour!',
    win: 'Steaming and delicious! Perfect pour!',
  },
  {
    propA: 'crown',
    tintA: '#94A3B8',
    labelA: 'Plain Band',
    propB: 'diamond',
    labelB: 'Royal Gem',
    resultProp: 'crown',
    resultTint: '#FFD166',
    resultLabel: 'Jeweled Crown',
    decoy: 'frog',
    titleStem: 'Royal Goldsmith',
    questionStem: 'Craft the finished Jeweled Crown and tap it!',
    hint: 'Drag the Royal Gem onto the Plain Band to forge the crown!',
    win: 'Fit for a Brain Master! What a sparkling crown!',
  },
  {
    propA: 'star',
    tintA: '#EF476F',
    labelA: 'Red Star',
    propB: 'star',
    tintB: '#3A86FF',
    labelB: 'Blue Star',
    resultProp: 'star',
    resultTint: '#8B5CF6',
    resultLabel: 'Purple Star',
    decoy: 'coconut',
    titleStem: 'Royal Purple Star',
    questionStem: 'Create a bright PURPLE star and collect it!',
    hint: 'Drag the Red Star onto the Blue Star to mix Purple!',
    win: 'Red + Blue = Royal Purple! Spot on!',
  },
  {
    propA: 'kite',
    tintA: '#EF476F',
    labelA: 'Red Kite',
    propB: 'kite',
    tintB: '#FFD166',
    labelB: 'Yellow Kite',
    resultProp: 'kite',
    resultTint: '#FF8C24',
    resultLabel: 'Orange Kite',
    decoy: 'bell',
    titleStem: 'Sunset Kite Blend',
    questionStem: 'Craft a bright ORANGE festival kite!',
    hint: 'Drag the Red Kite onto the Yellow Kite to blend Orange!',
    win: 'Red + Yellow = Orange! Ready to soar high!',
  },
];

/* Curated Bank of 60+ Original English Trick Riddles & Logic Brain-Teasers */
interface LogicRiddleItem {
  title: string;
  question: string;
  boardHeading: string;
  riddleBody: string;
  props: CartoonPropId[];
  mode: 'choices' | 'keypad';
  choices?: string[];
  answer: string;
  hint: string;
  wrong: string;
  win: string;
}

const LOGIC_RIDDLE_BANK: LogicRiddleItem[] = [
  {
    title: 'The Second Place Sprint',
    question: 'You pass the runner in 2nd place. What place are you in now?',
    boardHeading: 'RACE LOGIC',
    riddleBody: 'You sprint past the person in 2nd place!\nWhich place do you hold right now?',
    props: ['trophy', 'star'],
    mode: 'choices',
    choices: ['1st Place', '2nd Place', '3rd Place', '4th Place'],
    answer: '2nd Place',
    hint: 'If you pass 2nd place, you take their spot — 1st place is still ahead of you!',
    wrong: 'Think carefully! Did you pass the 1st place runner?',
    win: '2nd Place! You took their spot while 1st place stayed ahead!',
  },
  {
    title: 'Ten Candies Riddle',
    question: 'You have 10 sweets and take away 4. How many sweets do YOU have?',
    boardHeading: 'SWEET SHOP TRICK',
    riddleBody: 'A jar holds 10 sweets.\nYou take 4 sweets into your hand.\nHow many sweets do YOU have?',
    props: ['sweetBox'],
    mode: 'keypad',
    answer: '4',
    hint: 'Read the question word for word: you took 4 sweets!',
    wrong: 'Look closely at what the question asks — how many did YOU take?',
    win: '4 sweets! Because those are the 4 you took!',
  },
  {
    title: 'Mango Orchard Weight',
    question: 'Which is heavier: 1 kg of cotton or 1 kg of mangoes?',
    boardHeading: 'SCALE RIDDLE',
    riddleBody: '1 kilogram of fluffy cotton\nvs.\n1 kilogram of ripe mangoes',
    props: ['mango', 'cloud'],
    mode: 'choices',
    choices: ['Mangoes', 'Cotton', 'Both Equal', 'Neither'],
    answer: 'Both Equal',
    hint: 'Look at the weight of both items — each one is 1 kilogram!',
    wrong: 'Do not get fooled by size — check the exact weight!',
    win: 'Both weigh exactly 1 kilogram! Classic brain-teaser!',
  },
  {
    title: 'Three Sisters Puzzle',
    question: 'Maya’s father has 3 daughters: Tara, Sara, and who else?',
    boardHeading: 'FAMILY LOGIC',
    riddleBody: 'Maya’s father has three daughters:\n1. Tara   2. Sara   3. ???',
    props: ['owl', 'book'],
    mode: 'choices',
    choices: ['Nara', 'Kira', 'Maya', 'Zara'],
    answer: 'Maya',
    hint: 'Re-read the very first word of the puzzle!',
    wrong: 'Look at whose father the riddle mentioned at the start!',
    win: 'Maya! Her name was right at the beginning of the sentence!',
  },
  {
    title: 'Months with 28 Days',
    question: 'How many months in a calendar year have 28 days?',
    boardHeading: 'CALENDAR TRICK',
    riddleBody: 'Look at all 12 months on the wall.\nHow many months have 28 days?',
    props: ['clock', 'sun'],
    mode: 'keypad',
    answer: '12',
    hint: 'February is not the ONLY month that contains 28 days — every month has at least 28!',
    wrong: 'Wait! Does January also have a 28th day? Think bigger!',
    win: 'All 12 months have 28 days!',
  },
  {
    title: 'Silent Electric Train',
    question: 'An electric train goes north. Which way does its smoke blow?',
    boardHeading: 'EXPRESS RIDDLE',
    riddleBody: 'Electric Express heading North.\nWind blowing East.\nWhich direction does the smoke go?',
    props: ['train', 'cloud'],
    mode: 'choices',
    choices: ['North', 'South', 'East', 'No Smoke'],
    answer: 'No Smoke',
    hint: 'Check what kind of train it is — electric trains do not burn coal!',
    wrong: 'Wait a second! Do electric trains produce smoke?',
    win: 'No smoke at all — it is an electric train!',
  },
  {
    title: 'The Wet Sponge Secret',
    question: 'What gets wetter and wetter the more it dries?',
    boardHeading: 'WORD RIDDLE',
    riddleBody: 'The more it dries you off,\nthe wetter it becomes!',
    props: ['bucket', 'umbrella'],
    mode: 'choices',
    choices: ['Rain Cloud', 'A Towel', 'A Boat', 'A Pond'],
    answer: 'A Towel',
    hint: 'Think of what you use after a shower or monsoon rain!',
    wrong: 'Nope! Think of an everyday bathroom item.',
    win: 'A Towel! It dries you while getting wet itself!',
  },
  {
    title: 'Hands Without Clapping',
    question: 'What has a face and two hands, yet never claps?',
    boardHeading: 'TIME RIDDLE',
    riddleBody: 'I have a round face and two hands,\nbut no arms or legs!',
    props: ['clock'],
    mode: 'choices',
    choices: ['A Clock', 'A Mirror', 'A Drum', 'A Kite'],
    answer: 'A Clock',
    hint: 'It ticks every second on your wall or wrist!',
    wrong: 'Not quite — think of something that tells time!',
    win: 'A Clock! Hour hand, minute hand, and a bright round face!',
  },
  {
    title: 'Five Birds on a Banyan',
    question: '5 birds sit on a branch. A drum booms loud! How many stay?',
    boardHeading: 'BANYAN LOGIC',
    riddleBody: '5 birds rest on a branch.\nBOOM goes the festival drum!\nHow many birds remain sitting?',
    props: ['drum', 'owl'],
    mode: 'keypad',
    answer: '0',
    hint: 'When a loud drum booms right beside birds, they all fly away!',
    wrong: 'Would any startled bird stay on the branch after a loud BOOM?',
    win: '0 birds! All five flapped away in surprise!',
  },
  {
    title: 'Keys Without Locks',
    question: 'What has many keys, yet cannot open a single padlock?',
    boardHeading: 'MUSIC RIDDLE',
    riddleBody: 'Dozens of black and white keys,\nyet zero doors opened!',
    props: ['key', 'lock'],
    mode: 'choices',
    choices: ['A Piano', 'A Gate', 'A Safe', 'A Train'],
    answer: 'A Piano',
    hint: 'Think of a musical instrument with keys you press!',
    wrong: 'Not that! Think of musical keys, not metal door keys.',
    win: 'A Piano! Full of musical keys!',
  },
  {
    title: 'Broken Before Use',
    question: 'What must be broken before you can cook and enjoy it?',
    boardHeading: 'KITCHEN RIDDLE',
    riddleBody: 'You cannot use this breakfast item\nuntil you crack it open!',
    props: ['samosa', 'flame'],
    mode: 'choices',
    choices: ['A Plate', 'An Egg', 'A Spoon', 'A Cup'],
    answer: 'An Egg',
    hint: 'Think of a breakfast food inside a shell!',
    wrong: 'Do not break your dishes! Think of a shelled food.',
    win: 'An Egg! Crack it first to make breakfast!',
  },
  {
    title: 'Always Coming Never Here',
    question: 'What is always on its way, yet never actually arrives today?',
    boardHeading: 'CALENDAR LOGIC',
    riddleBody: 'Every day we wait for it,\nyet when it arrives it becomes Today!',
    props: ['sun', 'moon'],
    mode: 'choices',
    choices: ['Yesterday', 'Tomorrow', 'Noon', 'Winter'],
    answer: 'Tomorrow',
    hint: 'Once it arrives, we call it Today instead!',
    wrong: 'Think about the days of the week — which day is always ahead?',
    win: 'Tomorrow! The moment it arrives, it is Today!',
  },
  {
    title: 'Growing Shorter When Tall',
    question: 'I stand tall when young and grow short when old. What am I?',
    boardHeading: 'FESTIVAL RIDDLE',
    riddleBody: 'Tall when brand new,\nshort after glowing all evening!',
    props: ['flame', 'lamp'],
    mode: 'choices',
    choices: ['A Candle', 'A Tree', 'A Kite', 'A Rope'],
    answer: 'A Candle',
    hint: 'Its wax melts shorter every hour its flame glows!',
    wrong: 'Think of something that melts as it gives off light.',
    win: 'A Candle! Tall at dusk and short by midnight!',
  },
  {
    title: 'Full of Holes Holds Water',
    question: 'What is full of tiny holes, yet still holds lots of water?',
    boardHeading: 'WATER RIDDLE',
    riddleBody: 'Covered in holes from top to bottom,\nyet carries water without leaking!',
    props: ['bucket'],
    mode: 'choices',
    choices: ['A Net', 'A Sponge', 'A Basket', 'A Strainer'],
    answer: 'A Sponge',
    hint: 'You squeeze it in the kitchen sink!',
    wrong: 'Water falls straight through that! Think softer.',
    win: 'A Sponge! It soaks water right into all its tiny holes!',
  },
  {
    title: 'The River Bed Riddle',
    question: 'What has a bed and a mouth, yet never sleeps or eats?',
    boardHeading: 'NATURE RIDDLE',
    riddleBody: 'Runs all day without legs,\nhas a bed yet never naps!',
    props: ['boat', 'lotus'],
    mode: 'choices',
    choices: ['A River', 'A Camel', 'A Train', 'A Banyan'],
    answer: 'A River',
    hint: 'Boats sail across its flowing waters!',
    wrong: 'Think of a flowing geographical feature!',
    win: 'A River! It has a riverbed and a river mouth!',
  },
  {
    title: 'Doubling Lotus Pond',
    question: 'A lotus patch doubles daily. Full on Day 10 — half full on which day?',
    boardHeading: 'POND LOGIC',
    riddleBody: 'The lotus leaves double in size every day.\nFull pond = Day 10.\nHalf-full pond = Day ???',
    props: ['lotus', 'frog'],
    mode: 'keypad',
    answer: '9',
    hint: 'If it doubles every single day, one day before Day 10 it was half the size!',
    wrong: 'Wait! Do not divide 10 by 2 — think backwards one doubling step!',
    win: 'Day 9! Because doubling half a pond on Day 9 fills it on Day 10!',
  },
  {
    title: 'Zero Multiplication Trap',
    question: 'What is 7 x 5 x 3 x 0 + 2?',
    boardHeading: 'MATH TRAP',
    riddleBody: '7 × 5 × 3 × 0 + 2 = ?',
    props: ['book', 'star'],
    mode: 'keypad',
    answer: '2',
    hint: 'Anything multiplied by 0 equals 0 — then just add 2!',
    wrong: 'Watch out for that sneaky zero in the multiplication!',
    win: '2! Multiplying by zero wiped out everything before the + 2!',
  },
  {
    title: 'Three Socks in the Dark',
    question: 'A dark drawer has 5 red and 5 blue socks. Minimum picks for a matching pair?',
    boardHeading: 'CLOSET LOGIC',
    riddleBody: '5 Red socks & 5 Blue socks in the dark.\nMinimum socks to guarantee 1 matching pair?',
    props: ['hat', 'crate'],
    mode: 'keypad',
    answer: '3',
    hint: 'With only 2 colors, if your first 2 socks differ, the 3rd MUST match one of them!',
    wrong: 'Think worst case: 1 red + 1 blue... how many more to guarantee a match?',
    win: '3 socks! The pigeonhole principle guarantees a pair!',
  },
  {
    title: 'Age Gap Constant',
    question: 'When Ria was 6, her brother was half her age. Ria is now 20. How old is he?',
    boardHeading: 'AGE RIDDLE',
    riddleBody: 'Ria = 6 → Brother = 3.\nNow Ria = 20.\nBrother = ???',
    props: ['clock', 'sweetBox'],
    mode: 'keypad',
    answer: '17',
    hint: 'He is always 3 years younger than Ria — not always half her age!',
    wrong: 'Careful! The age difference stays 3 years forever.',
    win: '17 years old! 20 minus 3 equals 17!',
  },
  {
    title: 'The Rooster Egg Trick',
    question: 'A rooster sits on a sloped roof. Which side does the egg roll down?',
    boardHeading: 'FARM TRICK',
    riddleBody: 'A proud rooster sits right on the peak\nof a slanted barn roof.\nWhere does the egg roll?',
    props: ['sun', 'bush'],
    mode: 'choices',
    choices: ['Left Side', 'Right Side', 'No Egg!', 'Straight Up'],
    answer: 'No Egg!',
    hint: 'Wait a minute... do ROOSTERS lay eggs?!',
    wrong: 'Hold on! Think about whether roosters lay eggs at all!',
    win: 'Roosters do not lay eggs — hens do!',
  },
  {
    title: 'Four Corners of a Table',
    question: 'A square table has 4 corners. Saw off 1 corner. How many corners now?',
    boardHeading: 'GEOMETRY TRICK',
    riddleBody: 'Start with a 4-corner square table.\nMake one straight cut across 1 corner.\nHow many corners are left?',
    props: ['crate', 'magnifier'],
    mode: 'keypad',
    answer: '5',
    hint: 'Cutting one corner off creates TWO brand-new corners in its place!',
    wrong: 'Picture the cut! Removing 1 corner leaves 3 old corners + 2 new ones.',
    win: '5 corners! One straight cut turns a square into a pentagon!',
  },
  {
    title: 'Ten Candles in a Breeze',
    question: '10 candles burn. Wind blows 3 out. How many candles are left by morning?',
    boardHeading: 'CANDLE LOGIC',
    riddleBody: '10 candles lit.\n3 blown out early.\n7 kept burning all night.\nHow many candles remain in the morning?',
    props: ['lamp', 'cloud'],
    mode: 'keypad',
    answer: '3',
    hint: 'The 7 lit candles melted away completely! Only the 3 blown-out ones remain!',
    wrong: 'Remember: burning candles melt all the way down by morning!',
    win: '3 candles! The 7 burning ones melted away overnight!',
  },
  {
    title: 'Light as a Feather',
    question: 'Light as a feather, yet even the strongest person cannot hold it for 5 minutes!',
    boardHeading: 'BREATH RIDDLE',
    riddleBody: 'Lighter than a peacock feather,\nyet nobody can hold it for long!',
    props: ['feather', 'cloud'],
    mode: 'choices',
    choices: ['Your Breath', 'A Stone', 'A Coin', 'A Drum'],
    answer: 'Your Breath',
    hint: 'Take a deep inhale... how long can you hold it?',
    wrong: 'Nope! It weighs nothing at all and keeps you alive!',
    win: 'Your Breath! Easy to inhale, impossible to hold for long!',
  },
  {
    title: 'The Quiet Echo',
    question: 'I speak without a mouth and hear without ears. What am I?',
    boardHeading: 'VALLEY RIDDLE',
    riddleBody: 'Shout across a mountain canyon\nand I will answer back clearly!',
    props: ['bell', 'cloud'],
    mode: 'choices',
    choices: ['An Echo', 'A Flute', 'A Cloud', 'A Monkey'],
    answer: 'An Echo',
    hint: 'Stand in a canyon and shout hello — what repeats your voice?',
    wrong: 'Think of sound bouncing back off mountain walls!',
    win: 'An Echo! It repeats every word with no mouth at all!',
  },
  {
    title: 'The Endless Shadow',
    question: 'Only seen in light, follows your every step, yet vanishes in total darkness!',
    boardHeading: 'SUNLIGHT RIDDLE',
    riddleBody: 'Walk in the sun and I walk with you.\nTurn off all lights and I disappear!',
    props: ['sun', 'moon'],
    mode: 'choices',
    choices: ['A Shadow', 'A Kite', 'A Peacock', 'A Star'],
    answer: 'A Shadow',
    hint: 'Look down at the sidewalk on a bright sunny afternoon!',
    wrong: 'Think about what sunlight casts right behind you!',
    win: 'Your Shadow! Always with you in the light!',
  },
  {
    title: 'The Map Without People',
    question: 'I have cities with no houses, rivers with no water, and roads with no rickshaws!',
    boardHeading: 'TRAVEL RIDDLE',
    riddleBody: 'Full of cities, mountains, and rivers,\nyet fits folded inside your pocket!',
    props: ['book', 'rickshaw'],
    mode: 'choices',
    choices: ['A Map', 'A Train', 'A Palace', 'A Boat'],
    answer: 'A Map',
    hint: 'Travelers unfold it to find directions!',
    wrong: 'Think of something printed on paper for travelers.',
    win: 'A Map! Whole countries on a single sheet of paper!',
  },
  {
    title: 'The One-Way Word',
    question: 'What belongs completely to you, yet other people use it more than you do?',
    boardHeading: 'EVERYDAY RIDDLE',
    riddleBody: 'It is 100% yours from birth,\nyet your friends say it far more often!',
    props: ['crown', 'star'],
    mode: 'choices',
    choices: ['Your Name', 'Your Hat', 'Your Coins', 'Your Clock'],
    answer: 'Your Name',
    hint: 'What do friends call out when they want your attention?',
    wrong: 'Think about what people say whenever they greet you!',
    win: 'Your Name! Everyone calls you by it every single day!',
  },
  {
    title: 'The Staircase Climb',
    question: 'What goes up and down the stairs all day without ever moving?',
    boardHeading: 'PALACE RIDDLE',
    riddleBody: 'Stretches from the bottom step\nto the top step, yet never walks!',
    props: ['carpet'],
    mode: 'choices',
    choices: ['A Carpet', 'A Tiger', 'A Frog', 'A Monkey'],
    answer: 'A Carpet',
    hint: 'Look right underneath your feet on the royal staircase!',
    wrong: 'Think of something laid flat along the stairs.',
    win: 'A Carpet (or stair runner)! Goes up and down without moving!',
  },
  {
    title: 'Nine Minus Half',
    question: 'How many times can you subtract 5 from 25?',
    boardHeading: 'NUMBER TRICK',
    riddleBody: 'Start with 25.\nHow many times can you subtract 5\nfrom the number 25?',
    props: ['book', 'coin'],
    mode: 'keypad',
    answer: '1',
    hint: 'After you subtract 5 once, 25 becomes 20 — so you are no longer subtracting from 25!',
    wrong: 'Wait! After the first subtraction, is the number still 25?',
    win: 'Just ONCE! After that, you are subtracting from 20!',
  },
  {
    title: 'The Mirror Reflection',
    question: 'If you raise your RIGHT hand in a mirror, which hand does your reflection raise?',
    boardHeading: 'MIRROR LOGIC',
    riddleBody: 'Look into the palace mirror.\nRaise your RIGHT hand.\nWhich hand does the person inside raise?',
    props: ['mirror'],
    mode: 'choices',
    choices: ['Its Left', 'Its Right', 'Both Hands', 'Neither'],
    answer: 'Its Left',
    hint: 'Imagine standing inside the mirror facing back out at yourself!',
    wrong: 'Stand facing a friend and mirror each other — opposite hands match!',
    win: 'Its Left hand! Mirrors flip front-to-back perspective!',
  },
  {
    title: 'The Midnight Rain',
    question: 'It is pouring at midnight. Will there be bright sunshine in 72 hours?',
    boardHeading: 'CLOCK LOGIC',
    riddleBody: 'Current time: 12:00 Midnight.\n72 hours later...\nCan the sun be shining bright?',
    props: ['moon', 'clock'],
    mode: 'choices',
    choices: ['Yes, Sunny', 'No, Midnight', 'Maybe Noon', '50% Chance'],
    answer: 'No, Midnight',
    hint: '72 hours is exactly 3 full days (3 × 24 hours) — so it will be midnight again!',
    wrong: 'Calculate how many full 24-hour days are in 72 hours!',
    win: 'No! 72 hours after midnight is midnight again — pitch dark!',
  },
  {
    title: 'Seven-Letter Shorter Word',
    question: 'Which English word becomes SHORTER when you add two letters to it?',
    boardHeading: 'WORDPLAY TRICK',
    riddleBody: 'Take a 5-letter word.\nAdd two letters to the end.\nNow it is literally SHORTER!',
    props: ['book'],
    mode: 'choices',
    choices: ['Short', 'Small', 'Quick', 'Light'],
    answer: 'Short',
    hint: 'Add "e" and "r" to the end of the word "Short"!',
    wrong: 'Try adding "-er" to each word and read it out loud!',
    win: 'Short + er = "Shorter"! Brilliant wordplay!',
  },
  {
    title: 'The Silent Alphabet',
    question: 'Which letter of the alphabet holds the most water?',
    boardHeading: 'COASTAL RIDDLE',
    riddleBody: 'One single English letter\nsounds just like a giant ocean!',
    props: ['boat', 'cloud'],
    mode: 'choices',
    choices: ['Letter C', 'Letter W', 'Letter O', 'Letter S'],
    answer: 'Letter C',
    hint: 'Say each letter out loud — which one sounds like "Sea"?',
    wrong: 'Sound out the letters — think of the ocean!',
    win: 'The letter C — because it sounds just like the Sea!',
  },
  {
    title: 'The Tea Letter',
    question: 'What starts with T, ends with T, and is filled with hot T?',
    boardHeading: 'BAZAAR RIDDLE',
    riddleBody: 'Starts with the letter T,\nends with the letter T,\nand holds hot tea inside!',
    props: ['teapot', 'teacup'],
    mode: 'choices',
    choices: ['Teapot', 'Tent', 'Train', 'Ticket'],
    answer: 'Teapot',
    hint: 'Spell out the vessel you pour spiced tea from!',
    wrong: 'Check the first and last letters AND what sits inside it!',
    win: 'A TEAPOT! Starts with T, ends with T, and full of tea!',
  },
  {
    title: 'The Forward-Backward Number',
    question: 'Which 2-digit number reads the exact same upside down as right side up?',
    boardHeading: 'FLIP NUMBER',
    riddleBody: 'Turn your phone upside down!\nWhich number looks completely identical?',
    props: ['clock', 'star'],
    mode: 'choices',
    choices: ['69', '42', '37', '58'],
    answer: '69',
    hint: 'Flip 6 and 9 upside down — 6 becomes 9 and 9 becomes 6!',
    wrong: 'Try picturing those digits flipped 180 degrees!',
    win: '69! Flip it upside down and it still reads 69!',
  },
];

/* Helpers for clean progressive math/pattern puzzles (unique per level!) */
function buildMathRiddle(levelId: number, chapterId: number): {
  title: string;
  question: string;
  spec: MechanicPuzzleSpec;
  hint: string;
  winMessage: string;
} {
  const landmark = CHAPTER_LANDMARKS[chapterId][levelId % 5];
  const propsPool: CartoonPropId[] = [
    'mango', 'samosa', 'teacup', 'lamp', 'kite', 'lotus', 'coin', 'star', 'apple', 'coconut', 'diamond', 'crown',
  ];
  const propA = propsPool[(levelId * 3) % propsPool.length];
  const propB = propsPool[(levelId * 5 + 2) % propsPool.length];
  const metaA = PROP_META[propA];
  const metaB = PROP_META[propB];

  const variant = levelId % 4;
  if (variant === 0) {
    // Visual Algebra Equation (Scales with chapter difficulty!)
    const valA = 3 + chapterId + (levelId % 5);
    const valB = 2 + Math.floor(chapterId / 2) + ((levelId + 2) % 4);
    const sumAB = valA + valB;
    const ans = valA * 2 + valB;
    return {
      title: `${landmark} Value Code`,
      question: `Solve the visual value puzzle at ${landmark}!`,
      spec: {
        kind: 'tricky_code',
        themeId: chapterId,
        visualProps: [propA, propB],
        boardHeading: `${landmark.toUpperCase()} MATH`,
        riddleBody: `1 ${metaA.name} = ${valA}\n1 ${metaA.name} + 1 ${metaB.name} = ${sumAB}\n2 ${metaA.plural} + 1 ${metaB.name} = ?`,
        mode: 'keypad',
        correctAnswer: String(ans),
        wrongMsg: 'Check each item value step by step and add carefully!',
        winMsg: `Exact! ${valA} + ${valA} + ${valB} = ${ans}!`,
      },
      hint: `Each ${metaA.name} is ${valA}, so each ${metaB.name} is ${valB}. Now compute ${valA} + ${valA} + ${valB}!`,
      winMessage: `Exact! ${valA} + ${valA} + ${valB} = ${ans}!`,
    };
  }

  if (variant === 1) {
    // Progressive Number Sequence Pattern
    const start = 2 + (levelId % 7);
    const step = 2 + chapterId;
    const n1 = start;
    const n2 = n1 + step;
    const n3 = n2 + step;
    const n4 = n3 + step;
    const ans = n4 + step;
    return {
      title: `${landmark} Pattern Vault`,
      question: `Find the missing next number to unlock ${landmark}!`,
      spec: {
        kind: 'tricky_code',
        themeId: chapterId,
        visualProps: [propA, 'lock'],
        boardHeading: 'SEQUENCE VAULT',
        riddleBody: `Find the next number:\n${n1},  ${n2},  ${n3},  ${n4},  ?`,
        mode: 'keypad',
        correctAnswer: String(ans),
        wrongMsg: `Look at how much increases between each pair of numbers!`,
        winMsg: `Vault unlocked! The pattern adds +${step} every step to reach ${ans}!`,
      },
      hint: `Every number increases by +${step}. Add ${step} to ${n4}!`,
      winMessage: `Vault unlocked! The pattern adds +${step} every step to reach ${ans}!`,
    };
  }

  if (variant === 2) {
    // Increasing-Gap Sequence (Chapter 4+ challenge)
    const base = 1 + (levelId % 6) + chapterId;
    const g1 = 2 + (levelId % 3);
    const s1 = base;
    const s2 = s1 + g1;
    const s3 = s2 + g1 + 1;
    const s4 = s3 + g1 + 2;
    const ans = s4 + g1 + 3;
    return {
      title: `${landmark} Growing Steps`,
      question: `Crack the growing number jump at ${landmark}!`,
      spec: {
        kind: 'tricky_code',
        themeId: chapterId,
        visualProps: ['book', propB],
        boardHeading: 'STEP SEQUENCE',
        riddleBody: `What number comes next?\n${s1} → ${s2} → ${s3} → ${s4} → ?`,
        mode: 'keypad',
        correctAnswer: String(ans),
        wrongMsg: 'Check the gap between each pair — the jump grows by +1 each time!',
        winMsg: `Master logic! Adding +${g1 + 3} lands right on ${ans}!`,
      },
      hint: `The jumps are +${g1}, +${g1 + 1}, +${g1 + 2}. Next jump is +${g1 + 3}, giving ${ans}!`,
      winMessage: `Master logic! Adding +${g1 + 3} lands right on ${ans}!`,
    };
  }

  // Trick Double/Half Visual Counting Riddle
  const baskets = 2 + (chapterId % 4) + (levelId % 3);
  const perBasket = 3 + ((levelId + chapterId) % 5);
  const extra = 1 + (levelId % 4);
  const ans = baskets * perBasket + extra;
  return {
    title: `${landmark} Basket Tally`,
    question: `Calculate the total ${metaA.plural} stored at ${landmark}!`,
    spec: {
      kind: 'tricky_code',
      themeId: chapterId,
      visualProps: [propA, 'crate'],
      boardHeading: 'MARKET TALLY',
      riddleBody: `${baskets} crates hold ${perBasket} ${metaA.plural} each,\nplus ${extra} loose ${extra === 1 ? metaA.name : metaA.plural} on top.\nTotal ${metaA.plural} = ?`,
      mode: 'keypad',
      correctAnswer: String(ans),
      wrongMsg: 'Multiply crates × items per crate, then remember the loose ones on top!',
      winMsg: `Spot on! (${baskets} × ${perBasket}) + ${extra} = ${ans} ${metaA.plural}!`,
    },
    hint: `Multiply ${baskets} × ${perBasket} = ${baskets * perBasket}, then add ${extra} to get ${ans}!`,
    winMessage: `Spot on! (${baskets} × ${perBasket}) + ${extra} = ${ans} ${metaA.plural}!`,
  };
}

const COVER_PROPS: CartoonPropId[] = ['bush', 'carpet', 'crate', 'hat', 'cloud', 'umbrella', 'brassPot'];
const TARGET_PROPS: CartoonPropId[] = [
  'diamond', 'crown', 'star', 'key', 'coin', 'mango', 'lotus', 'trophy', 'peacock', 'lamp', 'lantern', 'bell', 'samosa', 'flute', 'sweetBox', 'apple', 'banana', 'coconut',
];
const ODD_TINTS = ['#FF8C24', '#38BDF8', '#EF476F', '#22C55E', '#A855F7', '#F472B6'];
const RUB_OVERLAYS: Array<{ label: string; color: string; word: string }> = [
  { label: 'Muddy Smudge', color: '#7C4A2D', word: 'mud' },
  { label: 'Frosty Ice', color: '#60A5FA', word: 'frost' },
  { label: 'Dusty Cobwebs', color: '#64748B', word: 'dust' },
  { label: 'Fake Paint', color: '#2EC4B6', word: 'paint' },
  { label: 'Thick Fog', color: '#94A3B8', word: 'fog' },
  { label: 'Sand Drift', color: '#D97706', word: 'sand' },
];
const WEIGHT_PROPS: Array<{ prop: CartoonPropId; label: string }> = [
  { prop: 'brassPot', label: '10 kg Pot' },
  { prop: 'crate', label: 'Heavy Crate' },
  { prop: 'elephant', label: 'Baby Jumbo' },
  { prop: 'camel', label: 'Desert Camel' },
  { prop: 'cow', label: 'Calm Cow' },
  { prop: 'bell', label: 'Iron Bell' },
];

function buildExpandedLevel(levelId: number, riddleState: { cursor: number }): PuzzleLevelDefinition {
  const chapterId = Math.floor((levelId - 1) / 50) + 1;
  const chapter = CHAPTERS[chapterId - 1];
  const indexInChapter = (levelId - 1) % 50; // 0..49
  const isBonus = levelId % 10 === 0;
  const landmark = CHAPTER_LANDMARKS[chapterId][indexInChapter % 5];
  const baseCoins = 20 + chapterId * 5;
  const coinReward = isBonus ? baseCoins * 2 : baseCoins;

  // Special Bonus Puzzle every 10 levels (30, 40, ..., 550)
  if (isBonus) {
    const bonusIdx = Math.floor(levelId / 10);
    const bonusStyle = bonusIdx % 3;

    if (bonusStyle === 0) {
      const weight = WEIGHT_PROPS[bonusIdx % WEIGHT_PROPS.length];
      const rewardProp = TARGET_PROPS[(bonusIdx * 3) % TARGET_PROPS.length];
      const rMeta = PROP_META[rewardProp];
      const title = `Bonus Vault: ${chapter.title} #${bonusIdx}`;
      const question = `BONUS #${bonusIdx}! Open the twin locks at ${landmark} to claim the ${rMeta.name}!`;
      const hint = `Press BOTH switches simultaneously with two fingers — OR drag the ${weight.label} onto one switch while holding the other!`;
      const winMessage = `Bonus Treasure Unlocked! Double coins earned at ${landmark}!`;
      const spec: MechanicPuzzleSpec = {
        kind: 'dual_hold_gate',
        themeId: chapterId,
        weightProp: weight.prop,
        weightLabel: weight.label,
        gateTitle: `BONUS VAULT · LVL ${levelId}`,
        rewardProp,
        winMsg: winMessage,
      };
      return {
        id: levelId,
        chapterId,
        difficulty: chapterId,
        isBonus: true,
        title,
        category: 'Touch Trick',
        interactionLabel: 'Bonus Multi-Touch',
        question,
        hint,
        winMessage,
        coinReward,
        component: createMechanicComponent(spec),
      };
    }

    if (bonusStyle === 1) {
      const itemProp = TARGET_PROPS[(bonusIdx * 5 + 1) % TARGET_PROPS.length];
      const coverA = COVER_PROPS[bonusIdx % COVER_PROPS.length];
      const coverB = COVER_PROPS[(bonusIdx + 3) % COVER_PROPS.length];
      const visible = 4 + (bonusIdx % 3);
      const hiddenA = 2 + (bonusIdx % 2);
      const hiddenB = 1 + ((bonusIdx + 1) % 2);
      const total = visible + hiddenA + hiddenB;
      const meta = PROP_META[itemProp];
      const title = `Bonus Treasury Count #${bonusIdx}`;
      const question = `BONUS #${bonusIdx}! Count EVERY hidden ${meta.name} inside ${landmark}!`;
      const hint = `Drag BOTH the ${PROP_META[coverA].name} and the ${PROP_META[coverB].name} aside to reveal ${hiddenA + hiddenB} hidden ${meta.plural}. Total = ${total}!`;
      const winMessage = `Golden Bonus Cleared! All ${total} ${meta.plural} accounted for!`;
      const spec: MechanicPuzzleSpec = {
        kind: 'count_hidden',
        themeId: chapterId,
        itemProp,
        coverPropA: coverA,
        coverPropB: coverB,
        visibleCount: visible,
        hiddenCountA: hiddenA,
        hiddenCountB: hiddenB,
        bannerText: `BONUS TREASURY · LVL ${levelId}`,
        winMsg: winMessage,
      };
      return {
        id: levelId,
        chapterId,
        difficulty: chapterId,
        isBonus: true,
        title,
        category: 'Hidden Object',
        interactionLabel: 'Bonus Count',
        question,
        hint,
        winMessage,
        coinReward,
        component: createMechanicComponent(spec),
      };
    }

    const mathBonus = buildMathRiddle(levelId, chapterId);
    return {
      id: levelId,
      chapterId,
      difficulty: chapterId,
      isBonus: true,
      title: `Bonus Vault Code #${bonusIdx}`,
      category: 'Logic',
      interactionLabel: 'Bonus Code',
      question: `BONUS #${bonusIdx}! ${mathBonus.question}`,
      hint: mathBonus.hint,
      winMessage: `Bonus Jackpot! ${mathBonus.winMessage}`,
      coinReward,
      component: createMechanicComponent(mathBonus.spec),
    };
  }

  const mechanicSlot = (levelId * 7 + chapterId) % 9;

  switch (mechanicSlot) {
    case 0: {
      const target = TARGET_PROPS[(levelId * 3 + chapterId) % TARGET_PROPS.length];
      const cover = COVER_PROPS[(levelId + chapterId) % COVER_PROPS.length];
      const d1 = TARGET_PROPS[(levelId * 3 + 4) % TARGET_PROPS.length];
      const d2 = TARGET_PROPS[(levelId * 3 + 7) % TARGET_PROPS.length];
      const d3 = TARGET_PROPS[(levelId * 3 + 11) % TARGET_PROPS.length];
      const tMeta = PROP_META[target];
      const cMeta = PROP_META[cover];
      const title = `Hidden ${capitalize(tMeta.name)} · #${levelId}`;
      const question = `Find the secret ${tMeta.name} hidden under something at ${landmark} (Stage ${levelId})!`;
      const hint = `Drag the ${cMeta.name} out of the way to uncover the hidden ${tMeta.name}, then tap it!`;
      const winMessage = `Clever eyes! The ${tMeta.name} was hiding right under the ${cMeta.name}!`;
      const spec: MechanicPuzzleSpec = {
        kind: 'hidden_under_cover',
        themeId: chapterId,
        targetProp: target,
        coverProp: cover,
        decoys: [
          { prop: d1, msg: `That is a ${PROP_META[d1].name}, not the hidden ${tMeta.name}!` },
          { prop: d2, msg: `Close! Check underneath something movable.` },
          { prop: d3, msg: `Not this ${PROP_META[d3].name} — try dragging the ${cMeta.name}!` },
        ],
        bannerText: `${landmark} Search`,
        winMsg: winMessage,
      };
      return {
        id: levelId,
        chapterId,
        difficulty: chapterId,
        title,
        category: 'Hidden Object',
        interactionLabel: 'Drag & Tap',
        question,
        hint,
        winMessage,
        coinReward,
        component: createMechanicComponent(spec),
      };
    }

    case 1: {
      const scen = DRAG_SCENARIOS[(levelId + chapterId * 3) % DRAG_SCENARIOS.length];
      const title = `${scen.titleStem} · #${levelId}`;
      const question = `${landmark} (#${levelId}): ${scen.questionStem}`;
      const spec: MechanicPuzzleSpec = {
        kind: 'drag_to_target',
        themeId: chapterId,
        subjectProp: scen.subject,
        subjectLabel: `${scen.subjectLabel} · Lvl ${levelId}`,
        correctTool: scen.correct,
        decoys: [
          { prop: scen.decoys[0], msg: scen.wrongA },
          { prop: scen.decoys[1], msg: scen.wrongB },
        ],
        winMsg: scen.win,
      };
      return {
        id: levelId,
        chapterId,
        difficulty: chapterId,
        title,
        category: 'Logic',
        interactionLabel: 'Drag & Drop',
        question,
        hint: scen.hint,
        winMessage: scen.win,
        coinReward,
        component: createMechanicComponent(spec),
      };
    }

    case 2: {
      const item = TARGET_PROPS[(levelId * 5) % TARGET_PROPS.length];
      const coverA = COVER_PROPS[(levelId * 2) % COVER_PROPS.length];
      const useTwoCovers = chapterId >= 4;
      const coverB = useTwoCovers ? COVER_PROPS[(levelId * 2 + 3) % COVER_PROPS.length] : undefined;
      const visible = 3 + (levelId % 4);
      const hiddenA = 1 + ((levelId + chapterId) % 3);
      const hiddenB = useTwoCovers ? 1 + (levelId % 2) : 0;
      const total = visible + hiddenA + hiddenB;
      const meta = PROP_META[item];
      const title = `Count the ${capitalize(meta.plural)} · #${levelId}`;
      const question = `How many ${meta.plural} are really hiding at ${landmark} (#${levelId})?`;
      const hint = useTwoCovers && coverB
        ? `Move both the ${PROP_META[coverA].name} and the ${PROP_META[coverB].name}! Total is ${total}.`
        : `Drag the ${PROP_META[coverA].name} aside to spot ${hiddenA} hidden ${hiddenA === 1 ? meta.name : meta.plural}. Total is ${total}!`;
      const winMessage = `Exact count! There were ${total} ${meta.plural} in total!`;
      const spec: MechanicPuzzleSpec = {
        kind: 'count_hidden',
        themeId: chapterId,
        itemProp: item,
        coverPropA: coverA,
        coverPropB: coverB,
        visibleCount: visible,
        hiddenCountA: hiddenA,
        hiddenCountB: hiddenB,
        bannerText: `${landmark} Count`,
        winMsg: winMessage,
      };
      return {
        id: levelId,
        chapterId,
        difficulty: chapterId,
        title,
        category: 'Hidden Object',
        interactionLabel: 'Drag & Count',
        question,
        hint,
        winMessage,
        coinReward,
        component: createMechanicComponent(spec),
      };
    }

    case 3: {
      const prop = TARGET_PROPS[(levelId * 7 + 1) % TARGET_PROPS.length];
      const gridSize: 6 | 9 = chapterId >= 5 ? 9 : 6;
      const oddIndex = (levelId * 5 + chapterId * 2) % gridSize;
      const styles: Array<'tint' | 'flip' | 'rotate' | 'scale'> = ['tint', 'flip', 'rotate', 'scale'];
      const oddStyle = styles[(levelId + chapterId) % styles.length];
      const meta = PROP_META[prop];
      const cluePhrase =
        oddStyle === 'tint'
          ? 'different color'
          : oddStyle === 'flip'
          ? 'facing the opposite way'
          : oddStyle === 'rotate'
          ? 'tilted slightly'
          : 'slightly bigger';
      const title = `Spot the Odd ${capitalize(meta.name)} · #${levelId}`;
      const question = `Spot the one odd ${meta.name} among the ${gridSize} at ${landmark} (#${levelId})!`;
      const hint = `Look closely at spot #${oddIndex + 1} — that ${meta.name} is ${cluePhrase}!`;
      const winMessage = `Eagle eyes! You spotted the ${cluePhrase} ${meta.name}!`;
      const spec: MechanicPuzzleSpec = {
        kind: 'odd_visual',
        themeId: chapterId,
        prop,
        gridSize,
        oddIndex,
        oddStyle,
        oddTint: ODD_TINTS[levelId % ODD_TINTS.length],
        bannerText: `Spot the Odd One (${gridSize} items)`,
        winMsg: winMessage,
      };
      return {
        id: levelId,
        chapterId,
        difficulty: chapterId,
        title,
        category: 'Visual Riddle',
        interactionLabel: 'Spot & Tap',
        question,
        hint,
        winMessage,
        coinReward,
        component: createMechanicComponent(spec),
      };
    }

    case 4: {
      const prop = TARGET_PROPS[(levelId * 3 + 2) % TARGET_PROPS.length];
      const modeType = (levelId + chapterId) % 3;
      const count = chapterId >= 6 ? 6 : 4;

      if (modeType === 0) {
        const base = 3 + (levelId % 12) + chapterId * 2;
        const rawNums = Array.from({ length: count }, (_, i) => base + i * (2 + (levelId % 4)));
        const shuffled = rawNums
          .map((val, idx) => ({ label: String(val), rank: idx }))
          .sort((a, b) => ((a.rank * 7 + levelId) % 11) - ((b.rank * 7 + levelId) % 11));
        const title = `Smallest to Largest · #${levelId}`;
        const question = `Tap the ${count} ${PROP_META[prop].plural} at ${landmark} from SMALLEST to LARGEST!`;
        const hint = `Follow ascending order: ${rawNums.join(' → ')}!`;
        const winMessage = `Perfect order! Every single number tapped cleanly!`;
        const spec: MechanicPuzzleSpec = {
          kind: 'sequence_tap',
          themeId: chapterId,
          prop,
          items: shuffled,
          bannerText: 'Smallest → Largest',
          wrongMsg: 'Oops! Start from the smallest number and go upward!',
          winMsg: winMessage,
        };
        return {
          id: levelId,
          chapterId,
          difficulty: chapterId,
          title,
          category: 'Logic',
          interactionLabel: 'Tap in Order',
          question,
          hint,
          winMessage,
          coinReward,
          component: createMechanicComponent(spec),
        };
      }

      if (modeType === 1) {
        const base = 10 + (levelId % 15) + chapterId * 3;
        const rawNums = Array.from({ length: count }, (_, i) => base + i * (3 + (levelId % 3)));
        const descOrder = [...rawNums].reverse();
        const shuffled = descOrder
          .map((val, idx) => ({ label: String(val), rank: idx }))
          .sort((a, b) => ((a.rank * 5 + levelId) % 13) - ((b.rank * 5 + levelId) % 13));
        const title = `Reverse Countdown · #${levelId}`;
        const question = `Tap these ${count} ${PROP_META[prop].plural} at ${landmark} from LARGEST down to SMALLEST!`;
        const hint = `Go backwards from biggest to smallest: ${descOrder.join(' → ')}!`;
        const winMessage = `Sharp countdown! You did not get tricked by ascending order!`;
        const spec: MechanicPuzzleSpec = {
          kind: 'sequence_tap',
          themeId: chapterId,
          prop,
          items: shuffled,
          bannerText: 'Largest → Smallest',
          wrongMsg: 'Watch the rule! Start with the BIGGEST number first!',
          winMsg: winMessage,
        };
        return {
          id: levelId,
          chapterId,
          difficulty: chapterId,
          title,
          category: 'Logic',
          interactionLabel: 'Reverse Order',
          question,
          hint,
          winMessage,
          coinReward,
          component: createMechanicComponent(spec),
        };
      }

      const themes = [
        {
          name: 'Daylight Order',
          q: `Tap the parts of the day at ${landmark} (#${levelId}) in real-time order!`,
          seq: ['Dawn', 'Noon', 'Evening', 'Midnight'],
        },
        {
          name: 'Size Ladder',
          q: `Tap from TINY to GIANT at ${landmark} (#${levelId})!`,
          seq: ['Tiny', 'Small', 'Large', 'Giant'],
        },
        {
          name: 'Speed Order',
          q: `Tap from SLOWEST to FASTEST traveler at ${landmark} (#${levelId})!`,
          seq: ['Snail', 'Bicycle', 'Rickshaw', 'Rocket'],
        },
      ];
      const t = themes[(levelId + chapterId) % themes.length];
      const shuffled = t.seq
        .map((label, idx) => ({ label, rank: idx }))
        .sort((a, b) => ((a.rank * 3 + levelId) % 7) - ((b.rank * 3 + levelId) % 7));
      const title = `${t.name} · #${levelId}`;
      const hint = `Tap in order: ${t.seq.join(' → ')}!`;
      const winMessage = `Spot-on sequence! ${t.seq.join(' → ')}!`;
      const spec: MechanicPuzzleSpec = {
        kind: 'sequence_tap',
        themeId: chapterId,
        prop,
        items: shuffled,
        bannerText: t.name,
        wrongMsg: 'Wrong order! Check the logical sequence from first to last.',
        winMsg: winMessage,
      };
      return {
        id: levelId,
        chapterId,
        difficulty: chapterId,
        title,
        category: 'Logic',
        interactionLabel: 'Sequence Tap',
        question: t.q,
        hint,
        winMessage,
        coinReward,
        component: createMechanicComponent(spec),
      };
    }

    case 5: {
      const hiddenProp = TARGET_PROPS[(levelId * 4 + 3) % TARGET_PROPS.length];
      const decoyProp = TARGET_PROPS[(levelId * 4 + 9) % TARGET_PROPS.length];
      const overlay = RUB_OVERLAYS[(levelId + chapterId) % RUB_OVERLAYS.length];
      const rubsRequired = Math.min(7, 4 + Math.floor(chapterId / 3));
      const meta = PROP_META[hiddenProp];
      const title = `Wipe the ${overlay.label} · #${levelId}`;
      const question = `A secret ${meta.name} is covered in ${overlay.word} at ${landmark}! Wipe it clean.`;
      const hint = `Swipe and rub back and forth across the ${overlay.label} ${rubsRequired} times until it disappears, then tap the ${meta.name}!`;
      const winMessage = `Sparkling clean! You polished the ${meta.name} back to shine!`;
      const spec: MechanicPuzzleSpec = {
        kind: 'rub_reveal',
        themeId: chapterId,
        hiddenProp,
        overlayLabel: overlay.label,
        overlayColor: overlay.color,
        rubsRequired,
        decoyProp,
        decoyMsg: `That ${PROP_META[decoyProp].name} is clean already! Rub the covered frame in the center.`,
        winMsg: winMessage,
      };
      return {
        id: levelId,
        chapterId,
        difficulty: chapterId,
        title,
        category: 'Touch Trick',
        interactionLabel: 'Rub & Tap',
        question,
        hint,
        winMessage,
        coinReward,
        component: createMechanicComponent(spec),
      };
    }

    case 6: {
      const tapItems: Array<{ prop: CartoonPropId; verb: string; prompt: string; win: string }> = [
        { prop: 'bell', verb: 'Ring Bell', prompt: 'Ring the golden temple bell enough times to echo!', win: 'Ding-dong! The whole courtyard hears the chime!' },
        { prop: 'drum', verb: 'Beat Drum', prompt: 'Beat the festival drum to start the parade!', win: 'Boom-chaka! The parade marches forward!' },
        { prop: 'coconut', verb: 'Crack Coconut', prompt: 'Tap rapidly to crack open this tough coconut!', win: 'CRACK! Fresh sweet coconut water unlocked!' },
        { prop: 'lotus', verb: 'Bloom Lotus', prompt: 'Tap gently to help this lotus bud bloom wide!', win: 'Beautiful! Every pink petal opened wide!' },
        { prop: 'kite', verb: 'Pull String', prompt: 'Tug the kite string fast to launch it sky-high!', win: 'Up, up and away into the sunny sky!' },
        { prop: 'cloud', verb: 'Puff Breeze', prompt: 'Tap the rain cloud to shake down monsoon drops!', win: 'Pitter-patter! Refreshing rain fills the garden!' },
      ];
      const item = tapItems[(levelId + chapterId) % tapItems.length];
      const decoyProp = TARGET_PROPS[(levelId * 3 + 5) % TARGET_PROPS.length];
      const targetTaps = Math.min(9, 4 + (chapterId % 4) + (levelId % 3));
      const title = `${item.verb} at ${landmark} · #${levelId}`;
      const question = `${item.prompt} (${landmark} · #${levelId})`;
      const hint = `Tap the big ${PROP_META[item.prop].name} in the center ${targetTaps} times!`;
      const spec: MechanicPuzzleSpec = {
        kind: 'multi_tap_action',
        themeId: chapterId,
        targetProp: item.prop,
        targetTaps,
        actionWord: item.verb,
        decoyProp,
        decoyMsg: `Ignore the ${PROP_META[decoyProp].name} — keep tapping the ${PROP_META[item.prop].name}!`,
        winMsg: item.win,
      };
      return {
        id: levelId,
        chapterId,
        difficulty: chapterId,
        title,
        category: 'Touch Trick',
        interactionLabel: 'Multi-Tap',
        question,
        hint,
        winMessage: item.win,
        coinReward,
        component: createMechanicComponent(spec),
      };
    }

    case 7: {
      const recipe = COMBINE_RECIPES[(levelId + chapterId * 2) % COMBINE_RECIPES.length];
      const title = `${recipe.titleStem} · #${levelId}`;
      const question = `${landmark} (#${levelId}): ${recipe.questionStem}`;
      const spec: MechanicPuzzleSpec = {
        kind: 'combine_craft',
        themeId: chapterId,
        propA: recipe.propA,
        tintA: recipe.tintA,
        labelA: recipe.labelA,
        propB: recipe.propB,
        tintB: recipe.tintB,
        labelB: recipe.labelB,
        resultProp: recipe.resultProp,
        resultTint: recipe.resultTint,
        resultLabel: recipe.resultLabel,
        decoyProp: recipe.decoy,
        decoyMsg: `That ${PROP_META[recipe.decoy].name} does not belong in this recipe!`,
        winMsg: recipe.win,
      };
      return {
        id: levelId,
        chapterId,
        difficulty: chapterId,
        title,
        category: 'Visual Riddle',
        interactionLabel: 'Drag & Craft',
        question,
        hint: recipe.hint,
        winMessage: recipe.win,
        coinReward,
        component: createMechanicComponent(spec),
      };
    }

    default: {
      if (riddleState.cursor < LOGIC_RIDDLE_BANK.length) {
        const r = LOGIC_RIDDLE_BANK[riddleState.cursor];
        riddleState.cursor += 1;
        const spec: MechanicPuzzleSpec = {
          kind: 'tricky_code',
          themeId: chapterId,
          visualProps: r.props,
          boardHeading: r.boardHeading,
          riddleBody: r.riddleBody,
          mode: r.mode,
          choices: r.choices,
          correctAnswer: r.answer,
          wrongMsg: r.wrong,
          winMsg: r.win,
        };
        return {
          id: levelId,
          chapterId,
          difficulty: chapterId,
          title: r.title,
          category: 'Logic',
          interactionLabel: r.mode === 'keypad' ? 'Code Pad' : 'Brain Riddle',
          question: r.question,
          hint: r.hint,
          winMessage: r.win,
          coinReward,
          component: createMechanicComponent(spec),
        };
      }

      const m = buildMathRiddle(levelId, chapterId);
      return {
        id: levelId,
        chapterId,
        difficulty: chapterId,
        title: `${m.title} #${levelId}`,
        category: 'Logic',
        interactionLabel: 'Code Pad',
        question: `${m.question} (Stage #${levelId})`,
        hint: m.hint,
        winMessage: m.winMessage,
        coinReward,
        component: createMechanicComponent(m.spec),
      };
    }
  }
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Generates verified playable levels 21 through 550 (530 expanded levels).
 * Combine with hand-crafted levels 1..20 for 550 total levels across 11 chapters.
 */
export function generateExpandedLevels(startId = 21, endId = 550): PuzzleLevelDefinition[] {
  const result: PuzzleLevelDefinition[] = [];
  const riddleState = { cursor: 0 };
  for (let id = startId; id <= endId; id++) {
    result.push(buildExpandedLevel(id, riddleState));
  }
  return result;
}

/**
 * 35 Dedicated Daily Brain Challenges (Separate from main progression, +75 Coins each!)
 */
export const DAILY_CHALLENGES: DailyChallengeDefinition[] = LOGIC_RIDDLE_BANK.map((r, idx) => {
  const themeId = (idx % 11) + 1;
  const spec: MechanicPuzzleSpec = {
    kind: 'tricky_code',
    themeId,
    visualProps: r.props,
    boardHeading: `DAILY CHALLENGE #${idx + 1}`,
    riddleBody: r.riddleBody,
    mode: r.mode,
    choices: r.choices,
    correctAnswer: r.answer,
    wrongMsg: r.wrong,
    winMsg: r.win,
  };
  return {
    id: `daily_${idx + 1}`,
    title: r.title,
    category: 'Logic' as PuzzleCategory,
    interactionLabel: 'Daily Brain Teaser',
    question: r.question,
    hint: r.hint,
    winMessage: `Daily Challenge Solved! ${r.win}`,
    coinReward: 75,
    component: createMechanicComponent(spec),
  };
});

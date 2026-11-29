import type {
  ChapterDefinition,
  DailyChallengeDefinition,
  PuzzleLevelDefinition,
} from '../types/game';
import {
  Level01Mango,
  Level02SleepyOwl,
  Level03TeaCups,
  Level04CoolTea,
  Level05TrafficJam,
} from './levelsPart1';
import {
  Level06FestivalLamps,
  Level07OddPeacock,
  Level08DualLockGate,
  Level09CricketSix,
  Level10MonsoonPuddle,
} from './levelsPart2';
import {
  Level11TickleElephant,
  Level12KiteTree,
  Level13GreenTriangle,
  Level14HungryMonkey,
  Level15MathFlip,
} from './levelsPart3';
import {
  Level16SneakyMouse,
  Level17RoyalDiamond,
  Level18ExpressTrain,
  Level19SixStars,
  Level20CrownMaster,
} from './levelsPart4';
import { CHAPTERS, DAILY_CHALLENGES, generateExpandedLevels } from './chaptersData';

export { CHAPTERS, DAILY_CHALLENGES };

/**
 * Original 20 Hand-Crafted Flagship Levels (Preserved intact in Chapter 1!)
 * Levels 10 and 20 are upgraded with Special Bonus Puzzle double rewards.
 */
const ORIGINAL_HANDCRAFTED_LEVELS: PuzzleLevelDefinition[] = [
  {
    id: 1,
    chapterId: 1,
    difficulty: 1,
    title: 'The Ripest Mango',
    category: 'Hidden Object',
    interactionLabel: 'Drag & Tap',
    question: 'Tap the biggest mango in the orchard!',
    hint: 'The biggest mango is hiding! Drag the thick green leaf cluster on the right side of the tree away.',
    winMessage: 'Aha! You found the giant King Mango hiding in the leaves!',
    coinReward: 20,
    component: Level01Mango,
  },
  {
    id: 2,
    chapterId: 1,
    difficulty: 1,
    title: 'Wake Up Professor Owl',
    category: 'Logic',
    interactionLabel: 'Drag',
    question: 'Wake up sleepy Professor Owl for class!',
    hint: 'The alarm clock will not work in the dark. Drag the big dark rain cloud away to reveal the morning sun!',
    winMessage: 'Good morning! Bright sunlight woke Professor Owl right up!',
    coinReward: 20,
    component: Level02SleepyOwl,
  },
  {
    id: 3,
    chapterId: 1,
    difficulty: 1,
    title: 'Count the Tea Cups',
    category: 'Hidden Object',
    interactionLabel: 'Drag & Count',
    question: 'How many clay tea cups are on the table?',
    hint: 'Move the brass teapot and the folded newspaper to find 3 hidden cups. Total is 8!',
    winMessage: 'Sharp eyes! 5 visible + 2 behind the teapot + 1 under the newspaper = 8!',
    coinReward: 25,
    component: Level03TeaCups,
  },
  {
    id: 4,
    chapterId: 1,
    difficulty: 1,
    title: 'Cool Down the Hot Tea',
    category: 'Touch Trick',
    interactionLabel: 'Swipe / Wave',
    question: 'This spiced tea is boiling hot! Cool it down fast.',
    hint: 'Drag the bamboo hand fan back and forth across the hot steam (or swipe directly across the steam).',
    winMessage: 'Perfect 40°C! Now the spiced tea is just right to drink.',
    coinReward: 25,
    component: Level04CoolTea,
  },
  {
    id: 5,
    chapterId: 1,
    difficulty: 1,
    title: 'Beat the Traffic Jam',
    category: 'Visual Riddle',
    interactionLabel: 'Drag & Drop',
    question: 'Help the yellow auto-rickshaw reach the green flag!',
    hint: 'The heavy truck will not move! Drag the green finish flag all the way over to the auto-rickshaw.',
    winMessage: 'Clever shortcut! When traffic stops you, move the finish line!',
    coinReward: 25,
    component: Level05TrafficJam,
  },
  {
    id: 6,
    chapterId: 1,
    difficulty: 1,
    title: 'Light All Five Lamps',
    category: 'Logic',
    interactionLabel: 'Drag & Combine',
    question: 'Light up all 5 clay lamps for the evening festival!',
    hint: 'The matchbox is empty! Pick up the already-lit lamp and touch its flame to each of the 4 unlit lamps.',
    winMessage: 'All 5 lamps are glowing brightly! One little flame lit them all.',
    coinReward: 25,
    component: Level06FestivalLamps,
  },
  {
    id: 7,
    chapterId: 1,
    difficulty: 1,
    title: 'Spot the Odd Peacock',
    category: 'Touch Trick',
    interactionLabel: 'Rub & Tap',
    question: 'Find the peacock with a different tail color!',
    hint: 'Look at the bottom-right peacock with a tiny paint drop. Rub its feathers back and forth to wipe off the fake blue paint, then tap it!',
    winMessage: 'Busted! That golden peacock tried to hide under blue paint!',
    coinReward: 30,
    component: Level07OddPeacock,
  },
  {
    id: 8,
    chapterId: 1,
    difficulty: 1,
    title: 'Dual-Lock Palace Gate',
    category: 'Touch Trick',
    interactionLabel: 'Multi-Touch',
    question: 'Open the royal gate! Press BOTH golden locks at the exact same time.',
    hint: 'Hold both LOCK 1 and LOCK 2 together with two fingers — OR drag the heavy 10 kg brass pot onto one lock while tapping the other!',
    winMessage: 'Click-clack! Both royal locks pressed together — welcome inside!',
    coinReward: 30,
    component: Level08DualLockGate,
  },
  {
    id: 9,
    chapterId: 1,
    difficulty: 1,
    title: 'Score the Winning Six',
    category: 'Visual Riddle',
    interactionLabel: 'Drag & Tap',
    question: 'Hit a giant SIX on the final ball to win the cricket match!',
    hint: 'The cricket bat is way too tiny! Drag the magnifying glass over the tiny bat to enlarge it, then tap Bowl the Ball.',
    winMessage: 'WHACK! A towering six right out of the stadium!',
    coinReward: 30,
    component: Level09CricketSix,
  },
  {
    id: 10,
    chapterId: 1,
    difficulty: 1,
    isBonus: true,
    title: 'Bonus: Monsoon Puddle Rescue',
    category: 'Logic',
    interactionLabel: 'Bonus Puzzle',
    question: 'BONUS LEVEL! Help Maya cross the rainy street without getting wet!',
    hint: 'Solve both problems: drag the green banana leaf onto her broken umbrella, and drag the wooden plank over the puddle.',
    winMessage: 'Dry from head to toe! Bonus double coins earned!',
    coinReward: 60,
    component: Level10MonsoonPuddle,
  },
  {
    id: 11,
    chapterId: 1,
    difficulty: 1,
    title: 'Make Baby Jumbo Smile',
    category: 'Touch Trick',
    interactionLabel: 'Rub / Tickle',
    question: 'Baby elephant Jumbo is grumpy today. Make him laugh!',
    hint: 'Pick up the colorful peacock feather and rub it back and forth across Jumbo’s belly to tickle him!',
    winMessage: 'Hahaha! A feather tickle always turns a frown upside down!',
    coinReward: 30,
    component: Level11TickleElephant,
  },
  {
    id: 12,
    chapterId: 1,
    difficulty: 1,
    title: 'Save the Tangled Kite',
    category: 'Logic',
    interactionLabel: 'Drag & Tap',
    question: 'Aryan’s kite is stuck high in the banyan tree! Bring it down safely.',
    hint: 'Do not use the scissors! Drag the puffy white wind cloud right next to the kite and tap the cloud 3 times to blow it free.',
    winMessage: 'Whoosh! A gentle breeze guided the kite safely back down!',
    coinReward: 35,
    component: Level12KiteTree,
  },
  {
    id: 13,
    chapterId: 1,
    difficulty: 1,
    title: 'Tap the Green Triangle',
    category: 'Visual Riddle',
    interactionLabel: 'Drag & Mix',
    question: 'Tap the GREEN triangle!',
    hint: 'There is no green triangle yet! Drag the Blue Triangle onto the Yellow Triangle to mix them into Green, then tap it.',
    winMessage: 'Blue + Yellow = GREEN! Brilliant color mixing!',
    coinReward: 35,
    component: Level13GreenTriangle,
  },
  {
    id: 14,
    chapterId: 1,
    difficulty: 1,
    title: 'Feed the Hungry Monkey',
    category: 'Visual Riddle',
    interactionLabel: 'Drag',
    question: 'Help the hungry monkey grab a ripe banana!',
    hint: 'The wooden ladder is way too short! Just pick up the monkey and lift him straight up to the bananas.',
    winMessage: 'Nom nom nom! Who needs a tall ladder when you have a helping hand?',
    coinReward: 35,
    component: Level14HungryMonkey,
  },
  {
    id: 15,
    chapterId: 1,
    difficulty: 1,
    title: 'Fix the Chalkboard Math',
    category: 'Logic',
    interactionLabel: 'Tap / Flip',
    question: 'Make this math equation TRUE by flipping just ONE tile!',
    hint: 'Tap (or drag downward on) the number 9 tile to flip it upside down into a 6, making 6 + 6 = 12!',
    winMessage: '6 + 6 = 12! Flipping the 9 upside down solved it in a snap!',
    coinReward: 35,
    component: Level15MathFlip,
  },
  {
    id: 16,
    chapterId: 1,
    difficulty: 1,
    title: 'Catch the Sneaky Mouse',
    category: 'Logic',
    interactionLabel: 'Drag & Tap',
    question: 'Catch the sneaky kitchen mouse before it runs away!',
    hint: 'Drag the heavy yellow spice jar from the shelf directly in front of the mouse hole, then tap the mouse.',
    winMessage: 'BONK! With its escape blocked, the sneaky mouse could not get away!',
    coinReward: 40,
    component: Level16SneakyMouse,
  },
  {
    id: 17,
    chapterId: 1,
    difficulty: 1,
    title: 'Find the Royal Diamond',
    category: 'Hidden Object',
    interactionLabel: 'Drag & Tap',
    question: 'Find the missing Royal Diamond in the treasure vault!',
    hint: 'All three boxes are empty inside! Drag the middle golden box completely out of the way to reveal the diamond underneath.',
    winMessage: 'Found it! Always remember to look underneath the box too!',
    coinReward: 40,
    component: Level17RoyalDiamond,
  },
  {
    id: 18,
    chapterId: 1,
    difficulty: 1,
    title: 'Stop the Express Train',
    category: 'Logic',
    interactionLabel: 'Drag & Drop',
    question: 'Save the calm cow before the express train arrives!',
    hint: 'The train brake is broken and the cow is too heavy to lift. Drag the bundle of fresh green grass to the Sunny Meadow above the tracks!',
    winMessage: 'Moo-velous! The hungry cow strolled right off the tracks for a tasty snack!',
    coinReward: 40,
    component: Level18ExpressTrain,
  },
  {
    id: 19,
    chapterId: 1,
    difficulty: 1,
    title: 'Six Hidden Lotus Stars',
    category: 'Hidden Object',
    interactionLabel: 'Explore & Tap',
    question: 'Find all 6 hidden golden stars in the Lotus Garden!',
    hint: 'Find stars: 1) in the bush, 2) tap the lantern, 3) move the frog, 4) tap the lotus 3 times, 5) move the cloud, 6) tap the golden star right on the wooden signpost!',
    winMessage: '6 out of 6! Even the golden star on the wooden signpost could not fool you!',
    coinReward: 45,
    component: Level19SixStars,
  },
  {
    id: 20,
    chapterId: 1,
    difficulty: 1,
    isBonus: true,
    title: 'Bonus: Crown the Brain Master',
    category: 'Visual Riddle',
    interactionLabel: 'Bonus Finale',
    question: 'BONUS LEVEL! Place the Golden Crown on the true Brain Master!',
    hint: 'Neither guest is the true Brain Master. Slide open the red royal curtain on the right to reveal the mirror labeled YOU, then drag the crown onto it!',
    winMessage: 'ALL HAIL THE BRAIN MASTER! Bonus double coins earned!',
    coinReward: 100,
    component: Level20CrownMaster,
  },
];

/**
 * Full 550-Level Modular Registry (11 Chapters x 50 Levels).
 * Easily expandable to 1,000+ levels by adding new chapters in chaptersData.ts.
 */
export const PUZZLE_LEVELS: PuzzleLevelDefinition[] = [
  ...ORIGINAL_HANDCRAFTED_LEVELS,
  ...generateExpandedLevels(21, 550),
];

const LEVEL_MAP = new Map<number, PuzzleLevelDefinition>(
  PUZZLE_LEVELS.map((lvl) => [lvl.id, lvl])
);

export function getLevelById(id: number): PuzzleLevelDefinition | undefined {
  return LEVEL_MAP.get(id);
}

export function getChapterById(chapterId: number): ChapterDefinition | undefined {
  return CHAPTERS.find((c) => c.id === chapterId);
}

export function getChapterForLevel(levelId: number): ChapterDefinition {
  const chapterId = Math.max(1, Math.min(CHAPTERS.length, Math.floor((levelId - 1) / 50) + 1));
  return CHAPTERS[chapterId - 1];
}

export function getLevelsByChapter(chapterId: number): PuzzleLevelDefinition[] {
  return PUZZLE_LEVELS.filter((lvl) => lvl.chapterId === chapterId);
}

/**
 * Deterministic Daily Brain Challenge picker based on calendar date (YYYY-MM-DD).
 */
export function getDailyChallengeForDate(dateStr: string): DailyChallengeDefinition {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) % 100000;
  }
  return DAILY_CHALLENGES[hash % DAILY_CHALLENGES.length];
}

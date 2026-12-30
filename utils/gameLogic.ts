import { WORD_DATA, CATEGORIES } from '../constants';
import { Difficulty, Player } from '../types';

// The last few words can never come up, also when all words are used.
const RECENT_WORDS_BLOCKED = 10;

export const getRandomWord = (
    categoryIds: string[], 
    difficulties: Difficulty[], 
    usedWords: string[] = [],
    customPool?: string[]
): { word: string; categoryName: string } => {
  
  // Handle Custom Pot Mode
  if (categoryIds.includes('custom') && customPool && customPool.length > 0) {
      // For custom mode, we might not track used words strictly or we assume the pool *is* the list
      // But standard logic: try to find one not used.
      const availableCustom = customPool.filter(w => !usedWords.includes(w));
      
      if (availableCustom.length > 0) {
          const randomWord = availableCustom[Math.floor(Math.random() * availableCustom.length)];
          return { word: randomWord, categoryName: 'Custom Pot' };
      } else {
          // If all custom words used, just pick from full pool (repeats allowed if exhausted)
          const randomWord = customPool[Math.floor(Math.random() * customPool.length)];
          return { word: randomWord, categoryName: 'Custom Pot' };
      }
  }

  // 1. Filter valid categories based on what the user selected (excluding custom)
  const validCategories = CATEGORIES.filter(c => categoryIds.includes(c.id) && c.id !== 'custom');
  
  if (validCategories.length === 0) {
    return { word: 'Error', categoryName: 'None' };
  }

  // 2. Build the candidate pool. A word that is in more than one selected
  //    category or difficulty counts once, so it does not come up more often.
  const categoryByWord = new Map<string, string>();

  validCategories.forEach(cat => {
      difficulties.forEach(diff => {
          WORD_DATA[cat.id]?.[diff]?.forEach(w => {
              if (!categoryByWord.has(w)) categoryByWord.set(w, cat.name);
          });
      });
  });

  const pool = [...categoryByWord.keys()];

  // If pool empty (shouldn't happen), fallback
  if (pool.length === 0) {
     return { word: 'Error', categoryName: 'None' };
  }

  // 3. Block the last few words, then keep only the least-used ones. Every word
  //    comes up once before any word repeats, and this also holds after the pool
  //    is empty and a new cycle starts.
  const timesUsed = new Map<string, number>();
  usedWords.forEach(w => timesUsed.set(w, (timesUsed.get(w) ?? 0) + 1));
  const countOf = (w: string) => timesUsed.get(w) ?? 0;

  const blockedCount = Math.min(RECENT_WORDS_BLOCKED, Math.floor(pool.length / 2));
  const recentWords = new Set(blockedCount > 0 ? usedWords.slice(-blockedCount) : []);
  const notRecent = pool.filter(w => !recentWords.has(w));
  const lowestCount = Math.min(...notRecent.map(countOf));
  const candidates = notRecent.filter(w => countOf(w) === lowestCount);

  // 4. Select word
  const word = candidates[Math.floor(Math.random() * candidates.length)];
  return { word, categoryName: categoryByWord.get(word)! };
};

// Soft weights: the chance to be the imposter grows with each round since the
// player last had the role. It never gets to 0% or 100%, so nobody is cleared.
const imposterWeight = (player: Player) =>
  1 + 0.5 * Math.min(player.roundsSinceImposter ?? 1, 4);

const pickWeightedIndex = (weights: number[]): number => {
  let target = Math.random() * weights.reduce((sum, w) => sum + w, 0);
  for (let i = 0; i < weights.length; i++) {
    target -= weights[i];
    if (target < 0) return i;
  }
  return weights.length - 1;
};

export const assignRoles = (players: Player[], imposterCount: number = 1): Player[] => {
  // Ensure imposter count is valid (can't have more imposters than players - 1)
  const safeImposterCount = Math.min(Math.max(1, imposterCount), players.length - 1);

  const imposters = new Set<number>();
  while (imposters.size < safeImposterCount) {
      const candidates = players.map((_, i) => i).filter(i => !imposters.has(i));
      imposters.add(candidates[pickWeightedIndex(candidates.map(i => imposterWeight(players[i])))]);
  }

  return players.map((p, i) => ({ ...p, isImposter: imposters.has(i), hasViewedRole: false }));
};

// Call this once per round, when the round really starts. A skipped word must
// not call it, so that the skipped deal does not count for anybody.
export const recordImposters = (players: Player[]): Player[] =>
  players.map(p => ({ ...p, roundsSinceImposter: p.isImposter ? 0 : (p.roundsSinceImposter ?? 1) + 1 }));

// The first starter is random. After that, the start goes around the table.
export const getNextStartingPlayer = (previousIndex: number | null, playerCount: number): number =>
  previousIndex === null
    ? Math.floor(Math.random() * playerCount)
    : (previousIndex + 1) % playerCount;

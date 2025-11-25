/**
 * Tarot Draw Service
 * Handles drawing cards with shuffle logic
 */

import { getRandomCard, getAllCards } from './tarot-api';

/**
 * Draw a single random card
 */
export async function drawCard() {
  try {
    const card = await getRandomCard();
    if (card) {
      return card;
    }
    
    // Fallback: get all cards and pick random
    const allCards = await getAllCards();
    if (allCards.length > 0) {
      const randomIndex = Math.floor(Math.random() * allCards.length);
      return allCards[randomIndex];
    }
    
    return null;
  } catch (error) {
    console.error('Error drawing card:', error);
    return null;
  }
}

/**
 * Draw multiple cards
 */
export async function drawCards(count = 3) {
  try {
    const allCards = await getAllCards();
    if (allCards.length === 0) return [];
    
    const drawn = [];
    const usedIndices = new Set();
    
    for (let i = 0; i < count && i < allCards.length; i++) {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * allCards.length);
      } while (usedIndices.has(randomIndex));
      
      usedIndices.add(randomIndex);
      drawn.push(allCards[randomIndex]);
    }
    
    return drawn;
  } catch (error) {
    console.error('Error drawing cards:', error);
    return [];
  }
}

/**
 * Shuffle array (Fisher-Yates algorithm)
 */
export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Shuffle deck
 */
export async function shuffleDeck() {
  try {
    const allCards = await getAllCards();
    return shuffleArray(allCards);
  } catch (error) {
    console.error('Error shuffling deck:', error);
    return [];
  }
}

/**
 * Determine if card is reversed (50% chance)
 */
export function isReversed() {
  return Math.random() < 0.5;
}


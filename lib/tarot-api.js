/**
 * Tarot API Service
 * Uses local tarot card data
 */

// Cache the cards data
let cardsCache = null;

/**
 * Load tarot cards data
 */
async function loadTarotData() {
    if (cardsCache) {
        return cardsCache;
    }

    try {
        let tarotCardsData;

        if (typeof window === 'undefined') {
            // Server-side: use fs to read JSON
            const fs = await import('fs');
            const path = await import('path');
            const filePath = path.join(process.cwd(), 'data', 'tarot-cards.json');
            const fileContents = fs.readFileSync(filePath, 'utf8');
            tarotCardsData = JSON.parse(fileContents);
        } else {
            // Client-side: fetch JSON from public folder
            const response = await fetch('/data/tarot-cards.json');
            if (!response.ok) {
                throw new Error('Failed to fetch tarot cards');
            }
            tarotCardsData = await response.json();
        }

        // Add image URLs (using placeholder - you can replace with actual tarot card images)
        // For now, we'll use a data URI approach or let the component handle placeholders
        cardsCache = tarotCardsData.map((card) => ({
            ...card,
            // Set to null - components will handle placeholder display
            image: null,
            images: {
                png: null
            }
        }));

        return cardsCache;
    } catch (error) {
        console.error('Error loading tarot cards:', error);
        return [];
    }
}

/**
 * Fetch all tarot cards from local data
 */
export async function getAllCards() {
    return await loadTarotData();
}

/**
 * Fetch a single card by name or slug
 */
export async function getCardByName(name) {
    try {
        // First try to get all cards and find by slug/name
        const allCards = await getAllCards();
        const slug = name.toLowerCase().replace(/-/g, ' ');

        const found = allCards.find((card) => {
            const cardName = card.name?.toLowerCase() || '';
            const cardSlug = cardName.replace(/\s+/g, '-');
            return cardName === slug || cardSlug === name.toLowerCase() || cardName.includes(slug);
        });

        if (found) return found;

        return null;
    } catch (error) {
        console.error('Error fetching card:', error);
        return null;
    }
}

/**
 * Get a random card
 */
export async function getRandomCard() {
    const allCards = await getAllCards();
    if (allCards.length > 0) {
        const randomIndex = Math.floor(Math.random() * allCards.length);
        return allCards[randomIndex];
    }
    return null;
}

/**
 * Get cards by suit (Major Arcana, Wands, Cups, Swords, Pentacles)
 */
export async function getCardsBySuit(suit) {
    const allCards = await getAllCards();
    return allCards.filter(
        (card) => card.suit?.toLowerCase() === suit.toLowerCase() || card.type?.toLowerCase() === suit.toLowerCase()
    );
}

/**
 * Get Major Arcana cards
 */
export async function getMajorArcana() {
    const allCards = await getAllCards();
    return allCards.filter(
        (card) =>
            card.type?.toLowerCase() === 'major arcana' || card.suit?.toLowerCase() === 'major arcana' || !card.suit
    );
}

/**
 * Get Minor Arcana cards
 */
export async function getMinorArcana() {
    const allCards = await getAllCards();
    return allCards.filter(
        (card) =>
            card.type?.toLowerCase() === 'minor arcana' || (card.suit && card.suit.toLowerCase() !== 'major arcana')
    );
}

/**
 * Search cards by meaning or keyword
 */
export async function searchCards(query) {
    const allCards = await getAllCards();
    const lowerQuery = query.toLowerCase();
    return allCards.filter(
        (card) =>
            card.name?.toLowerCase().includes(lowerQuery) ||
            card.meaning_up?.toLowerCase().includes(lowerQuery) ||
            card.meaning_rev?.toLowerCase().includes(lowerQuery) ||
            card.desc?.toLowerCase().includes(lowerQuery) ||
            card.suit?.toLowerCase().includes(lowerQuery)
    );
}

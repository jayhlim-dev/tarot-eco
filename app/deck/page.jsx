import { CardGrid } from '@/components/card-grid';
import { getAllCards } from '@/lib/tarot-api';

export default async function DeckPage() {
  const cards = await getAllCards();
  
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Full Tarot Deck</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Explore all {cards.length} tarot cards. Click on any card to learn more about its meaning.
        </p>
      </div>
      <CardGrid cards={cards} />
    </div>
  );
}


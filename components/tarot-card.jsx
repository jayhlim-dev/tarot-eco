'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { getCardImageUrl, slugify } from '@/lib/utils';
import { Card } from './ui/card';
import { CardPlaceholder } from './card-placeholder';

export function TarotCard({ card, reversed = false, size = 'default', className, link = true }) {
  if (!card) return null;
  
  const imageUrl = getCardImageUrl(card);
  const slug = slugify(card.name);
  const hasImage = imageUrl && !imageUrl.includes('placeholder.com');
  
  const sizes = {
    sm: 'w-24 h-40',
    default: 'w-32 h-56',
    md: 'w-40 h-64',
    lg: 'w-48 h-80',
    xl: 'w-64 h-96'
  };
  
  const cardContent = (
    <motion.div
      className={`relative ${sizes[size]} ${className || ''}`}
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      {hasImage ? (
        <Card className="h-full w-full overflow-hidden p-0">
          <div className="relative h-full w-full">
            <Image
              src={imageUrl}
              alt={card.name}
              fill
              className={`object-cover transition-transform duration-300 ${
                reversed ? 'rotate-180' : ''
              }`}
              sizes="(max-width: 768px) 128px, 256px"
            />
            {reversed && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <span className="text-xs font-bold text-white bg-red-600 px-2 py-1 rounded">
                  REVERSED
                </span>
              </div>
            )}
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
            <p className="text-xs font-semibold text-white text-center truncate">
              {card.name}
            </p>
          </div>
        </Card>
      ) : (
        <div className="relative h-full">
          <CardPlaceholder name={card.name} size={size} />
          {reversed && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-xl">
              <span className="text-xs font-bold text-white bg-red-600 px-2 py-1 rounded">
                REVERSED
              </span>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
  
  if (link) {
    return (
      <Link href={`/deck/${slug}`} className="block">
        {cardContent}
      </Link>
    );
  }
  
  return cardContent;
}


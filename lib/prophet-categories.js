/**
 * Prophet Reading Categories
 * Different types of tarot readings users can choose
 */

export const PROPHET_CATEGORIES = [
  {
    id: 'relationship',
    name: 'Relationship',
    icon: '💕',
    description: 'Insights about love, partnerships, and connections',
    color: 'from-pink-500 to-rose-500',
    questions: [
      'What do I need to know about my current relationship?',
      'How can I improve my love life?',
      'What is blocking me from finding love?'
    ]
  },
  {
    id: 'career',
    name: 'Career & Work',
    icon: '💼',
    description: 'Guidance for your professional path and ambitions',
    color: 'from-blue-500 to-indigo-500',
    questions: [
      'What should I focus on in my career?',
      'Is it time for a career change?',
      'How can I advance professionally?'
    ]
  },
  {
    id: 'life',
    name: 'Life Path',
    icon: '🌟',
    description: 'General guidance for your life journey',
    color: 'from-purple-500 to-violet-500',
    questions: [
      'What is my life path trying to tell me?',
      'What should I focus on right now?',
      'What changes are coming?'
    ]
  },
  {
    id: 'health',
    name: 'Health & Wellness',
    icon: '🌿',
    description: 'Insights about physical and mental well-being',
    color: 'from-green-500 to-emerald-500',
    questions: [
      'How can I improve my health?',
      'What does my body need right now?',
      'What is affecting my well-being?'
    ]
  },
  {
    id: 'finance',
    name: 'Finance & Abundance',
    icon: '💰',
    description: 'Guidance about money, wealth, and prosperity',
    color: 'from-yellow-500 to-amber-500',
    questions: [
      'What do I need to know about my finances?',
      'How can I attract abundance?',
      'What financial decisions should I make?'
    ]
  },
  {
    id: 'spiritual',
    name: 'Spiritual Growth',
    icon: '✨',
    description: 'Deepening your spiritual connection and understanding',
    color: 'from-indigo-500 to-purple-500',
    questions: [
      'How can I deepen my spiritual practice?',
      'What is my higher purpose?',
      'What spiritual lessons am I learning?'
    ]
  },
  {
    id: 'family',
    name: 'Family & Home',
    icon: '🏠',
    description: 'Insights about family relationships and home life',
    color: 'from-orange-500 to-red-500',
    questions: [
      'How can I improve family relationships?',
      'What does my home life need?',
      'What family patterns should I address?'
    ]
  },
  {
    id: 'creativity',
    name: 'Creativity & Expression',
    icon: '🎨',
    description: 'Unlocking your creative potential and self-expression',
    color: 'from-cyan-500 to-blue-500',
    questions: [
      'How can I express my creativity?',
      'What creative projects should I pursue?',
      'What is blocking my creative flow?'
    ]
  }
];

/**
 * Get category by ID
 */
export function getCategoryById(id) {
  return PROPHET_CATEGORIES.find(cat => cat.id === id);
}

/**
 * Get category-specific interpretation for a card
 */
export function getCategoryInterpretation(card, categoryId) {
  const baseMeaning = card.meaning_up || card.desc || '';
  const reversedMeaning = card.meaning_rev || '';
  
  const interpretations = {
    relationship: {
      upright: `In relationships, ${card.name} suggests ${baseMeaning.toLowerCase()}. This card encourages you to open your heart and communicate authentically with your partner or potential partners.`,
      reversed: reversedMeaning ? `When reversed in relationships, ${card.name} indicates ${reversedMeaning.toLowerCase()}. This may signal a need to address communication issues or emotional barriers.` : baseMeaning
    },
    career: {
      upright: `In your career, ${card.name} represents ${baseMeaning.toLowerCase()}. This card guides you to take strategic action and trust your professional instincts.`,
      reversed: reversedMeaning ? `Reversed in career matters, ${card.name} suggests ${reversedMeaning.toLowerCase()}. Consider reassessing your professional goals and approach.` : baseMeaning
    },
    life: {
      upright: `On your life path, ${card.name} signifies ${baseMeaning.toLowerCase()}. This card offers guidance for navigating your current life circumstances with wisdom and grace.`,
      reversed: reversedMeaning ? `When reversed in life matters, ${card.name} indicates ${reversedMeaning.toLowerCase()}. This may be a time for reflection and inner work.` : baseMeaning
    },
    health: {
      upright: `Regarding your health, ${card.name} suggests ${baseMeaning.toLowerCase()}. This card encourages you to listen to your body and prioritize your well-being.`,
      reversed: reversedMeaning ? `Reversed in health matters, ${card.name} may indicate ${reversedMeaning.toLowerCase()}. Pay attention to your body's signals and seek balance.` : baseMeaning
    },
    finance: {
      upright: `In financial matters, ${card.name} represents ${baseMeaning.toLowerCase()}. This card guides you toward wise financial decisions and abundance.`,
      reversed: reversedMeaning ? `When reversed financially, ${card.name} suggests ${reversedMeaning.toLowerCase()}. Be cautious with money and review your financial strategy.` : baseMeaning
    },
    spiritual: {
      upright: `On your spiritual journey, ${card.name} signifies ${baseMeaning.toLowerCase()}. This card invites you to deepen your connection with the divine and trust your intuition.`,
      reversed: reversedMeaning ? `Reversed spiritually, ${card.name} may indicate ${reversedMeaning.toLowerCase()}. This could be a time to reconnect with your spiritual practice.` : baseMeaning
    },
    family: {
      upright: `In family matters, ${card.name} suggests ${baseMeaning.toLowerCase()}. This card encourages harmony, understanding, and nurturing relationships at home.`,
      reversed: reversedMeaning ? `When reversed in family matters, ${card.name} indicates ${reversedMeaning.toLowerCase()}. There may be unresolved family dynamics to address.` : baseMeaning
    },
    creativity: {
      upright: `For your creativity, ${card.name} represents ${baseMeaning.toLowerCase()}. This card inspires you to express yourself authentically and pursue your artistic passions.`,
      reversed: reversedMeaning ? `Reversed creatively, ${card.name} suggests ${reversedMeaning.toLowerCase()}. You may need to break through creative blocks or self-doubt.` : baseMeaning
    }
  };
  
  return interpretations[categoryId] || {
    upright: baseMeaning,
    reversed: reversedMeaning || baseMeaning
  };
}


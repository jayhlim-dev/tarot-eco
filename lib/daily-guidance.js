/**
 * Daily Guidance Generator
 * Provides specific, actionable guidance for the day based on the card
 */

export function getDailyGuidance(card) {
  const cardName = card.name || '';
  const meaning = card.meaning_up || '';
  const reversed = card.meaning_rev || '';
  
  // Specific daily guidance based on card meanings
  const dailyGuidance = {
    'The Fool': {
      message: 'Today is a day of new beginnings and fresh starts. You may encounter unexpected opportunities or feel a sense of adventure calling you.',
      whatToExpect: [
        'Unexpected opportunities may arise',
        'A sense of spontaneity and freedom',
        'New experiences or encounters',
        'A chance to start something fresh'
      ],
      advice: 'Embrace the unknown today. Trust your instincts and be open to new possibilities. Don\'t overthink - sometimes the best decisions come from following your heart.'
    },
    'The Magician': {
      message: 'Today you have the power to manifest your desires. Your skills and resources are aligned, making this a perfect day to take action on your goals.',
      whatToExpect: [
        'Opportunities to use your talents',
        'Clear communication and understanding',
        'Resources coming together',
        'A chance to make things happen'
      ],
      advice: 'Focus your energy on one key goal today. You have everything you need - now is the time to act. Be confident in your abilities.'
    },
    'The High Priestess': {
      message: 'Today calls for inner reflection and listening to your intuition. Pay attention to your dreams, feelings, and subtle signs around you.',
      whatToExpect: [
        'Intuitive insights and gut feelings',
        'Hidden information coming to light',
        'A need for quiet contemplation',
        'Answers from within rather than outside'
      ],
      advice: 'Spend some quiet time alone today. Trust your inner voice and pay attention to your dreams or meditation. The answers you seek are within you.'
    },
    'The Empress': {
      message: 'Today is about nurturing, creativity, and abundance. You may experience growth, beauty, or feel particularly connected to nature and your senses.',
      whatToExpect: [
        'Feelings of abundance and gratitude',
        'Creative inspiration',
        'Nurturing relationships or situations',
        'Connection with nature or beauty'
      ],
      advice: 'Focus on self-care and nurturing yourself and others today. Express your creativity and appreciate the beauty around you. Abundance is flowing your way.'
    },
    'The Emperor': {
      message: 'Today requires structure, discipline, and taking control. You may need to make important decisions or establish boundaries in your life.',
      whatToExpect: [
        'Need for organization and planning',
        'Authority or leadership situations',
        'Important decisions to make',
        'Establishing structure or rules'
      ],
      advice: 'Take charge of your day with clear plans and boundaries. Make decisions confidently and don\'t be afraid to assert yourself when needed.'
    },
    'Judgement': {
      message: 'Today brings a moment of reflection and evaluation. You may receive clarity about past decisions or feel called to make important life changes.',
      whatToExpect: [
        'Moments of self-reflection',
        'Clarity about past choices',
        'A call to make changes',
        'Feeling of absolution or forgiveness'
      ],
      advice: 'Take time to reflect on your journey today. Evaluate what\'s working and what needs to change. This is a day of awakening and new understanding.'
    }
  };
  
  // Check if we have specific guidance for this card
  const specificGuidance = dailyGuidance[cardName];
  
  if (specificGuidance) {
    return specificGuidance;
  }
  
  // Generate generic daily guidance based on card meaning
  return {
    message: `Today, ${cardName} brings you ${meaning.toLowerCase()}. This energy will influence your day in meaningful ways.`,
    whatToExpect: [
      `Experiences related to ${meaning.toLowerCase()}`,
      'Opportunities to apply this energy',
      'Situations that reflect this card\'s message',
      'Moments of clarity or understanding'
    ],
    advice: `Focus on ${meaning.toLowerCase()} today. Pay attention to how this energy manifests in your daily activities and interactions.`
  };
}

export function getMonthlyGuidance(card) {
  const cardName = card.name || '';
  const meaning = card.meaning_up || '';
  
  // Specific monthly guidance based on card meanings
  const monthlyGuidance = {
    'The Fool': {
      message: 'This month marks a significant new beginning in your life. You\'re entering a fresh chapter with new opportunities and adventures ahead.',
      monthlyThemes: [
        'New beginnings and fresh starts',
        'Adventure and exploration',
        'Taking leaps of faith',
        'Embracing the unknown'
      ],
      whatToFocusOn: 'This month, embrace new opportunities without fear. Trust the journey ahead and be open to unexpected paths.',
      monthlyOutlook: 'A month of growth through new experiences. You may start new projects, meet new people, or embark on journeys that change your perspective.'
    },
    'The Magician': {
      message: 'This month you have the power to manifest your goals. All the tools and resources you need are at your disposal - it\'s time to make things happen.',
      monthlyThemes: [
        'Manifestation and creation',
        'Using your skills effectively',
        'Taking decisive action',
        'Turning ideas into reality'
      ],
      whatToFocusOn: 'Focus on one major goal this month and take consistent action. Your ability to create change is at its peak.',
      monthlyOutlook: 'A productive month where you can make significant progress on your goals. Your efforts will be rewarded, and you\'ll see tangible results.'
    },
    'The High Priestess': {
      message: 'This month calls for deep inner work and listening to your intuition. Hidden knowledge and spiritual insights will guide your path.',
      monthlyThemes: [
        'Inner wisdom and intuition',
        'Spiritual growth',
        'Hidden knowledge revealed',
        'Deep reflection and meditation'
      ],
      whatToFocusOn: 'Spend time in quiet reflection this month. Trust your inner voice and pay attention to signs and synchronicities.',
      monthlyOutlook: 'A month of inner transformation. You\'ll gain clarity about your path and discover truths that were previously hidden from you.'
    },
    'The Empress': {
      message: 'This month brings abundance, creativity, and nurturing energy. You\'ll experience growth in various areas of your life.',
      monthlyThemes: [
        'Abundance and prosperity',
        'Creative expression',
        'Nurturing relationships',
        'Connection with nature'
      ],
      whatToFocusOn: 'Focus on creating beauty and abundance this month. Nurture your relationships and express your creativity freely.',
      monthlyOutlook: 'A fertile month of growth and expansion. You\'ll see progress in creative projects, relationships, and personal development.'
    },
    'The Emperor': {
      message: 'This month requires structure, discipline, and taking control of your life. You\'ll establish foundations and make important decisions.',
      monthlyThemes: [
        'Structure and organization',
        'Leadership and authority',
        'Setting boundaries',
        'Building foundations'
      ],
      whatToFocusOn: 'Create structure and order in your life this month. Make important decisions and establish clear boundaries.',
      monthlyOutlook: 'A month of building and establishing. You\'ll create solid foundations for future growth and take on more responsibility.'
    },
    'Judgement': {
      message: 'This month brings a time of reflection, evaluation, and awakening. You\'ll gain clarity about your life path and make important decisions.',
      monthlyThemes: [
        'Self-reflection and evaluation',
        'Awakening and clarity',
        'Making important life changes',
        'Absolution and forgiveness'
      ],
      whatToFocusOn: 'Take time to reflect on your journey this month. Evaluate what needs to change and be ready to answer your inner calling.',
      monthlyOutlook: 'A transformative month where you\'ll gain deep insights about your life. You may make significant changes or experience a spiritual awakening.'
    }
  };
  
  // Check if we have specific guidance for this card
  const specificGuidance = monthlyGuidance[cardName];
  
  if (specificGuidance) {
    return specificGuidance;
  }
  
  // Generate generic monthly guidance
  return {
    message: `This month, ${cardName} brings you ${meaning.toLowerCase()}. This energy will influence your entire month.`,
    monthlyThemes: [
      `Themes of ${meaning.toLowerCase()}`,
      'Opportunities to grow in this area',
      'Challenges that help you develop',
      'Moments of clarity and understanding'
    ],
    whatToFocusOn: `Focus on ${meaning.toLowerCase()} throughout this month. Pay attention to how this energy manifests in your daily life.`,
    monthlyOutlook: `A month where ${meaning.toLowerCase()} will be prominent. You\'ll have opportunities to experience and work with this energy in meaningful ways.`
  };
}


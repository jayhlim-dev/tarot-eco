/**
 * Cache Service for localStorage and IndexedDB
 * Handles caching of daily/monthly cards and user history
 */

const DAILY_CARD_KEY = 'tarot_daily_card';
const MONTHLY_CARD_KEY = 'tarot_monthly_card';
const HISTORY_KEY = 'tarot_history';
const THEME_KEY = 'tarot_theme';
const ONBOARDING_KEY = 'tarot_onboarding_complete';

/**
 * Check if a date is today
 */
function isToday(dateString) {
  if (!dateString) return false;
  const date = new Date(dateString);
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

/**
 * Check if a date is in the current month
 */
function isCurrentMonth(dateString) {
  if (!dateString) return false;
  const date = new Date(dateString);
  const today = new Date();
  return (
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

/**
 * Get daily card from cache
 */
export function getDailyCard() {
  if (typeof window === 'undefined') return null;
  
  try {
    const cached = localStorage.getItem(DAILY_CARD_KEY);
    if (!cached) return null;
    
    const data = JSON.parse(cached);
    if (isToday(data.date)) {
      return data.card;
    }
    
    // Expired, remove it
    localStorage.removeItem(DAILY_CARD_KEY);
    return null;
  } catch (error) {
    console.error('Error getting daily card:', error);
    return null;
  }
}

/**
 * Save daily card to cache
 */
export function saveDailyCard(card) {
  if (typeof window === 'undefined') return;
  
  try {
    const data = {
      card,
      date: new Date().toISOString()
    };
    localStorage.setItem(DAILY_CARD_KEY, JSON.stringify(data));
    
    // Also add to history
    addToHistory(card, 'daily');
  } catch (error) {
    console.error('Error saving daily card:', error);
  }
}

/**
 * Check if daily card can be drawn
 */
export function canDrawDailyCard() {
  return getDailyCard() === null;
}

/**
 * Get monthly card from cache
 */
export function getMonthlyCard() {
  if (typeof window === 'undefined') return null;
  
  try {
    const cached = localStorage.getItem(MONTHLY_CARD_KEY);
    if (!cached) return null;
    
    const data = JSON.parse(cached);
    if (isCurrentMonth(data.date)) {
      return data.card;
    }
    
    // Expired, remove it
    localStorage.removeItem(MONTHLY_CARD_KEY);
    return null;
  } catch (error) {
    console.error('Error getting monthly card:', error);
    return null;
  }
}

/**
 * Save monthly card to cache
 */
export function saveMonthlyCard(card) {
  if (typeof window === 'undefined') return;
  
  try {
    const data = {
      card,
      date: new Date().toISOString()
    };
    localStorage.setItem(MONTHLY_CARD_KEY, JSON.stringify(data));
    
    // Also add to history
    addToHistory(card, 'monthly');
  } catch (error) {
    console.error('Error saving monthly card:', error);
  }
}

/**
 * Check if monthly card can be drawn
 */
export function canDrawMonthlyCard() {
  return getMonthlyCard() === null;
}

/**
 * Get all history
 */
export function getHistory() {
  if (typeof window === 'undefined') return [];
  
  try {
    const cached = localStorage.getItem(HISTORY_KEY);
    if (!cached) return [];
    return JSON.parse(cached);
  } catch (error) {
    console.error('Error getting history:', error);
    return [];
  }
}

/**
 * Add card to history
 */
export function addToHistory(card, type = 'draw', note = '') {
  if (typeof window === 'undefined') return;
  
  try {
    const history = getHistory();
    const entry = {
      card,
      type,
      date: new Date().toISOString(),
      note
    };
    
    history.unshift(entry);
    // Keep only last 100 entries
    const limited = history.slice(0, 100);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(limited));
  } catch (error) {
    console.error('Error adding to history:', error);
  }
}

/**
 * Update note for a history entry
 */
export function updateHistoryNote(index, note) {
  if (typeof window === 'undefined') return;
  
  try {
    const history = getHistory();
    if (history[index]) {
      history[index].note = note;
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    }
  } catch (error) {
    console.error('Error updating history note:', error);
  }
}

/**
 * Clear history
 */
export function clearHistory() {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing history:', error);
  }
}

/**
 * Get theme preference
 */
export function getTheme() {
  if (typeof window === 'undefined') return 'dark';
  
  try {
    return localStorage.getItem(THEME_KEY) || 'dark';
  } catch (error) {
    console.error('Error getting theme:', error);
    return 'dark';
  }
}

/**
 * Save theme preference
 */
export function saveTheme(theme) {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Error saving theme:', error);
  }
}

/**
 * Check if onboarding is complete
 */
export function isOnboardingComplete() {
  if (typeof window === 'undefined') return false;
  
  try {
    return localStorage.getItem(ONBOARDING_KEY) === 'true';
  } catch (error) {
    console.error('Error checking onboarding:', error);
    return false;
  }
}

/**
 * Mark onboarding as complete
 */
export function completeOnboarding() {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(ONBOARDING_KEY, 'true');
  } catch (error) {
    console.error('Error completing onboarding:', error);
  }
}


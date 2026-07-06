import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const AppContext = createContext(null);

const STORAGE_KEY = 'mboa_health_state_v1';

export const todayStr = () => new Date().toISOString().slice(0, 10);

const defaultState = {
  onboarded: false,
  user: null, // { name, age, country, email, avatarInitials }
  xp: 0,
  streak: 0,
  lastLessonDate: null,
  completedLessons: [], // lesson ids
  badges: [], // badge ids earned
  symptomCheckCount: 0,
  illnessReadIds: [],
  moodHistory: [], // { date, mood }
  journalEntries: [], // { date, text }
  activity: [], // { text, ts }
  apiKey: '',
  darkMode: false,
  subscriptionTier: 'free', // 'free' | 'pro' | 'max'
  lastQuizDate: null,
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return defaultState;
  }
}

const LEVELS = [
  { name: 'Health Apprentice', min: 0 },
  { name: 'Health Explorer', min: 150 },
  { name: 'Health Champion', min: 500 },
  { name: 'Health Master', min: 1200 },
];

export function getLevel(xp) {
  let current = LEVELS[0];
  let next = LEVELS[1];
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].min) {
      current = LEVELS[i];
      next = LEVELS[i + 1] || null;
    }
  }
  return { current, next };
}

export const BADGES = [
  { id: 'first_step', name: 'First Step', icon: '👣', condition: 'Complete your first lesson' },
  { id: 'week_warrior', name: 'Week Warrior', icon: '🔥', condition: 'Reach a 7 day streak' },
  { id: 'symptom_sleuth', name: 'Symptom Sleuth', icon: '🕵️', condition: 'Use the Symptom Checker 5 times' },
  { id: 'body_master', name: 'Body Master', icon: '🫀', condition: 'Complete the Body Basics unit' },
  { id: 'mental_champion', name: 'Mental Health Champion', icon: '💚', condition: 'Complete the Mental Health Zone' },
  { id: 'illness_expert', name: 'Illness Expert', icon: '📚', condition: 'Read 10 illness cards' },
  { id: 'top_scholar', name: 'Top Scholar', icon: '🏆', condition: 'Reach 500 XP' },
];

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const logActivity = useCallback((text) => {
    setState((s) => ({
      ...s,
      activity: [{ text, ts: Date.now() }, ...s.activity].slice(0, 20),
    }));
  }, []);

  const checkBadges = useCallback((s) => {
    const earned = new Set(s.badges);
    if (s.completedLessons.length >= 1) earned.add('first_step');
    if (s.streak >= 7) earned.add('week_warrior');
    if (s.symptomCheckCount >= 5) earned.add('symptom_sleuth');
    if (s.illnessReadIds.length >= 10) earned.add('illness_expert');
    if (s.xp >= 500) earned.add('top_scholar');
    return Array.from(earned);
  }, []);

  const completeOnboarding = useCallback((user) => {
    setState((s) => ({ ...s, onboarded: true, user }));
  }, []);

  const addXP = useCallback((amount) => {
    setState((s) => {
      const xp = s.xp + amount;
      const withBadges = { ...s, xp };
      withBadges.badges = checkBadges(withBadges);
      return withBadges;
    });
  }, [checkBadges]);

  const bumpStreak = useCallback(() => {
    setState((s) => {
      const today = todayStr();
      if (s.lastLessonDate === today) return s; // already counted today
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const streak = s.lastLessonDate === yesterday ? s.streak + 1 : 1;
      const withBadges = { ...s, streak, lastLessonDate: today };
      withBadges.badges = checkBadges(withBadges);
      return withBadges;
    });
  }, [checkBadges]);

  // Reset streak to 0 if a day was missed (checked on load)
  useEffect(() => {
    setState((s) => {
      if (!s.lastLessonDate) return s;
      const today = todayStr();
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      if (s.lastLessonDate !== today && s.lastLessonDate !== yesterday && s.streak !== 0) {
        return { ...s, streak: 0 };
      }
      return s;
    });
  }, []);

  const completeLesson = useCallback((lessonId, xpAmount = 10) => {
    setState((s) => {
      if (s.completedLessons.includes(lessonId)) return s;
      const completedLessons = [...s.completedLessons, lessonId];
      const xp = s.xp + xpAmount;
      let next = { ...s, completedLessons, xp };
      next.badges = checkBadges(next);
      return next;
    });
    bumpStreak();
    logActivity(`Completed a lesson (+${xpAmount} XP)`);
  }, [checkBadges, bumpStreak, logActivity]);

  const markIllnessRead = useCallback((illnessId) => {
    setState((s) => {
      if (s.illnessReadIds.includes(illnessId)) return s;
      const illnessReadIds = [...s.illnessReadIds, illnessId];
      let next = { ...s, illnessReadIds };
      next.badges = checkBadges(next);
      return next;
    });
  }, [checkBadges]);

  const incrementSymptomCheck = useCallback(() => {
    setState((s) => {
      const symptomCheckCount = s.symptomCheckCount + 1;
      let next = { ...s, symptomCheckCount };
      next.badges = checkBadges(next);
      return next;
    });
    logActivity('Used the Symptom Checker');
  }, [checkBadges, logActivity]);

  const logMood = useCallback((mood) => {
    setState((s) => ({
      ...s,
      moodHistory: [{ date: todayStr(), mood }, ...s.moodHistory].slice(0, 60),
    }));
    logActivity(`Checked in feeling ${mood}`);
  }, [logActivity]);

  const addJournalEntry = useCallback((text) => {
    setState((s) => ({
      ...s,
      journalEntries: [{ date: todayStr(), text }, ...s.journalEntries].slice(0, 100),
    }));
    logActivity('Wrote a journal entry');
  }, [logActivity]);

  const awardBadge = useCallback((badgeId) => {
    setState((s) => (s.badges.includes(badgeId) ? s : { ...s, badges: [...s.badges, badgeId] }));
  }, []);

  const setApiKey = useCallback((apiKey) => {
    setState((s) => ({ ...s, apiKey }));
  }, []);

  const TIER_NAMES = { free: 'MBOA Free', pro: 'MBOA Pro', max: 'MBOA Max' };

  const setSubscriptionTier = useCallback((tier) => {
    setState((s) => ({ ...s, subscriptionTier: tier }));
    logActivity(`Switched to ${TIER_NAMES[tier] || tier}`);
  }, [logActivity]);

  const updateUser = useCallback((updates) => {
    setState((s) => ({ ...s, user: { ...s.user, ...updates } }));
  }, []);

  const answerDailyQuiz = useCallback((isCorrect) => {
    setState((s) => {
      if (s.lastQuizDate === todayStr()) return s; // already answered today — no repeat XP
      let next = { ...s, lastQuizDate: todayStr() };
      if (isCorrect) {
        next.xp = s.xp + 5;
        next.badges = checkBadges(next);
      }
      return next;
    });
    if (isCorrect) logActivity('Answered the Daily Challenge correctly (+5 XP)');
  }, [checkBadges, logActivity]);

  const toggleDarkMode = useCallback(() => {
    setState((s) => ({ ...s, darkMode: !s.darkMode }));
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultState);
  }, []);

  const value = {
    state,
    completeOnboarding,
    addXP,
    completeLesson,
    markIllnessRead,
    incrementSymptomCheck,
    logMood,
    addJournalEntry,
    awardBadge,
    setApiKey,
    setSubscriptionTier,
    updateUser,
    answerDailyQuiz,
    toggleDarkMode,
    logActivity,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
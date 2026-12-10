import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { addRecent, removeRecent } from '../lib/recentSearches';
import { loadRecent, saveRecent } from './recentStore';

type RecentSearchesValue = {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
};

const RecentSearchesContext = createContext<RecentSearchesValue | null>(null);

export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    loadRecent().then(setRecent);
  }, []);

  function add(city: string) {
    setRecent((current) => {
      const next = addRecent(current, city);
      saveRecent(next);
      return next;
    });
  }

  function remove(city: string) {
    setRecent((current) => {
      const next = removeRecent(current, city);
      saveRecent(next);
      return next;
    });
  }

  return (
    <RecentSearchesContext.Provider value={{ recent, add, remove }}>
      {children}
    </RecentSearchesContext.Provider>
  );
}

export function useRecentSearches() {
  const context = useContext(RecentSearchesContext);
  if (context === null) {
    throw new Error('useRecentSearches must be used inside RecentSearchesProvider');
  }
  return context;
}

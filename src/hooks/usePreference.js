import { useEffect, useState } from 'react';
export default function usePreference(key, fallback, allowed) {
  const [value, setValue] = useState(() => {
    try { const saved = localStorage.getItem(key); return allowed.includes(saved) ? saved : fallback; }
    catch { return fallback; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, value); } catch { /* Storage may be unavailable. */ }
  }, [key, value]);
  return [value, setValue];
}

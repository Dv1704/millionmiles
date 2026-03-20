const FAVORITES_KEY = 'favorites';

export function getFavoriteIds() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveFavoriteIds(ids) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(new Set(ids))));
}

export function isFavorite(id) {
  return getFavoriteIds().includes(id);
}

export function toggleFavorite(id) {
  const ids = getFavoriteIds();
  const index = ids.indexOf(id);

  if (index >= 0) {
    ids.splice(index, 1);
  } else {
    ids.push(id);
  }

  saveFavoriteIds(ids);
  return ids;
}

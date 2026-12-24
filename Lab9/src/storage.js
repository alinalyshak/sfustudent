const key = "student69.entries.9";
export function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) return saved.filter(post =>
      ["id","title","text","date"].every(field => typeof post?.[field] === "string"));
  } catch { /* Хранилище отключено или запись повреждена. */ }
  return [];
}
export function persist(entries) {
  try { localStorage.setItem(key, JSON.stringify(entries)); }
  catch { console.warn("Публикации доступны только до перезагрузки."); }
}

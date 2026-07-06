const cache = new Map();

export async function fetchWikiSummary(title) {
  if (cache.has(title)) return cache.get(title);
  try {
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
    if (!res.ok) throw new Error('Not found');
    const data = await res.json();
    const result = {
      title: data.title,
      extract: data.extract,
      thumbnail: data.thumbnail?.source || null,
    };
    cache.set(title, result);
    return result;
  } catch (err) {
    return null;
  }
}

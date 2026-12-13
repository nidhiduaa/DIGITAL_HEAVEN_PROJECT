const baseUrl = import.meta.env.VITE_OPENLIBRARY_API_URL || 'https://openlibrary.org';

export function buildSearchUrl(query, page = 1, limit = 12) {
  const params = new URLSearchParams({
    q: query, page: String(page), limit: String(limit),
    fields: 'key,title,author_name,cover_i,first_publish_year,subject'
  });
  return `${baseUrl}/search.json?${params.toString()}`;
}
export function coverUrl(coverId) {
  return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : '';
}

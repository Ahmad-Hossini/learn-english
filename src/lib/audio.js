export function audioFileName(text) {
  const value = String(text).trim().replace(/\s+/g, ' ');
  let slug = value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!slug) return 'audio.mp3';
  if (slug.length > 100) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    slug = slug.slice(0, 80) + '-' + (hash >>> 0).toString(36);
  }
  return slug + '.mp3';
}
export function audioUrl(text) {
  return '/audio/' + audioFileName(text);
}

// Keep image URLs deterministic and provide a second route when the direct
// image host is unavailable inside Telegram's embedded browser.
export function getLessonImageSources(value) {
  const query = String(value || '')
    .replace(/\s*\/.*$/, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, ',')
    .slice(0, 80);
  if (!query) return ['', ''];
  const lock = [...query.toLowerCase()].reduce(
    (sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0,
    7,
  );
  const target = \`loremflickr.com/640/480/\${query}?lock=\${lock}\`;
  const encoded = encodeURIComponent(target);
  return [
    \`https://images.weserv.nl/?url=\${encoded}&output=webp\`,
    \`https://loremflickr.com/640/480/\${query}?lock=\${lock}\`,
  ];
}

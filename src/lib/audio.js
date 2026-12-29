export function audioFileName(text) {
  return `${String(text).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.wav`;
}

export function audioUrl(text) {
  return `/audio/${audioFileName(text)}`;
}

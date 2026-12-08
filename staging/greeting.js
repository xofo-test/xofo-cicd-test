/** Return a trimmed name from a URL search string, or an empty string. */
export function nameFromQuery(search) {
  const name = new URLSearchParams(search).get('name');
  return typeof name === 'string' && name.trim() ? name.trim() : '';
}

/** The greeting the page shows, for a name or for everyone. */
export function greeting(name) {
  const who = typeof name === 'string' && name.trim() ? name.trim() : 'everyone';
  return `Hello, ${who}!`;
}

/**
 * Headings in the shared page data may still mark a phrase with *asterisks*
 * (a habit from the group site). This site sets every heading in one weight and
 * colour, so the marks are dropped. Everything else is escaped, so a heading can
 * never carry markup.
 */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The same heading as plain text, for titles, labels and alt text. */
export const plain = (t: string): string => t.replace(/\*([^*]+)\*/g, '$1');

export const accent = (t: string): string => esc(plain(t));

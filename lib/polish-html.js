// Final clean-up for HTML strings before they are rendered.

// Icon names ("arrow_forward") are font ligatures. Keep them out of the page text, where
// search engines, AI tools and screen readers would read them as words: move the name to
// data-icon and let CSS draw it (see .material-symbols-outlined in globals.css).
function hideIconNames(html) {
  return html.replace(
    /<(span|div)\b([^>]*\bmaterial-symbols-outlined\b[^>]*)>\s*([a-z0-9_]+)\s*<\/\1\s*>/g,
    (_, tag, attrs, name) => {
      const rest = attrs.replace(/\s*\b(data-icon|aria-hidden)="[^"]*"/g, "");
      return `<${tag}${rest} data-icon="${name}" aria-hidden="true"></${tag}>`;
    },
  );
}

// Close gaps in heading levels (h1 then h3) without changing the design: looks come from
// classes, so only the tag changes. Headings that were siblings stay siblings.
function fixHeadingLevels(html) {
  const stack = [];
  return html.replace(/<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1\s*>/g, (_, level, attrs, inner) => {
    const from = Number(level);
    while (stack.length && stack[stack.length - 1].from >= from) stack.pop();
    const to = from === 1 ? 1 : stack.length ? stack[stack.length - 1].to + 1 : 2;
    stack.push({ from, to });
    return `<h${to}${attrs}>${inner}</h${to}>`;
  });
}

export const polishHtml = (html) => fixHeadingLevels(hideIconNames(html));

import type { Whitepaper } from "./whitepapers";

function esc(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]!);
}

export function whitepaperCardHtml(whitepaper: Whitepaper): string {
  const title = esc(whitepaper.title);
  const description = esc(whitepaper.description);
  const url = esc(whitepaper.url);
  return `<article class="podcast-card whitepaper-card">
    <div class="podcast-card__body">
      <h2 class="podcast-card__title"><a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Open whitepaper: ${title} (opens in a new tab)">${title}</a></h2>
      <p class="podcast-card__excerpt">${description}</p>
      <div class="podcast-card__actions"><a class="whitepaper-card__link" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Read whitepaper: ${title} (opens in a new tab)">Get whitepaper <span aria-hidden="true">↗</span></a></div>
    </div>
  </article>`;
}

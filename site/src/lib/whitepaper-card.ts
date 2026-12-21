import type { Whitepaper } from "./whitepapers";

function esc(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]!);
}

const documentIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6M9 9h2"/></svg>';

export function whitepaperCardHtml(whitepaper: Whitepaper): string {
  const title = esc(whitepaper.title);
  const description = esc(whitepaper.description);
  const url = esc(whitepaper.url);
  const thumbnail = whitepaper.imageUrl
    ? `<img src="${esc(whitepaper.imageUrl)}" alt="${esc(whitepaper.imageAlt ?? "")}" loading="lazy" decoding="async" width="640" height="360" />`
    : `<span class="podcast-card__placeholder whitepaper-card__placeholder">${documentIcon}</span>`;
  return `<article class="podcast-card whitepaper-card">
    <a class="podcast-card__image" href="${url}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true" data-whitepaper-open data-whitepaper-title="${title}">${thumbnail}</a>
    <div class="podcast-card__body">
      <p class="podcast-card__label">Whitepaper</p>
      <h2 class="podcast-card__title"><a href="${url}" target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" data-whitepaper-open data-whitepaper-title="${title}">${title}</a></h2>
      <p class="podcast-card__excerpt">${description}</p>
      <div class="podcast-card__actions"><a class="whitepaper-card__link" href="${url}" target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" aria-label="Get whitepaper: ${title}" data-whitepaper-open data-whitepaper-title="${title}">Get whitepaper <span aria-hidden="true">→</span></a></div>
    </div>
  </article>`;
}

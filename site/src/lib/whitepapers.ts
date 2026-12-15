import { defineQuery } from "groq";
import { sanityClient } from "./sanity-client";

interface SanityWhitepaper {
  _id: string;
  title?: string;
  description?: string;
  url?: string;
}

export interface Whitepaper {
  id: string;
  title: string;
  description: string;
  url: string;
}

export const WHITEPAPERS_PAGE_SIZE = 10;

export interface PaginatedWhitepapers {
  whitepapers: Whitepaper[];
  page: number;
  totalPages: number;
}

let whitepapersPromise: Promise<Whitepaper[]> | undefined;

const WHITEPAPERS_QUERY = defineQuery(/* groq */ `
  *[_type == "whitepaper"] | order(_createdAt desc) {
    _id, title, description, url
  }
`);

async function fetchWhitepapers(): Promise<Whitepaper[]> {
  const documents = await sanityClient.fetch<SanityWhitepaper[]>(WHITEPAPERS_QUERY);
  return documents.flatMap((document) => {
    const title = document.title?.trim();
    const description = document.description?.trim();
    let url: URL;
    try {
      url = new URL(document.url ?? "");
    } catch {
      return [];
    }
    if (!title || !description || !["http:", "https:"].includes(url.protocol)) return [];

    return [{
      id: document._id,
      title,
      description,
      url: url.href,
    }];
  });
}

export function getWhitepapers(): Promise<Whitepaper[]> {
  if (!whitepapersPromise) {
    whitepapersPromise = fetchWhitepapers().catch((error) => {
      whitepapersPromise = undefined;
      throw error;
    });
  }
  return whitepapersPromise;
}

export async function getPaginatedWhitepapers(page: number): Promise<PaginatedWhitepapers> {
  const all = await getWhitepapers();
  const totalPages = Math.max(1, Math.ceil(all.length / WHITEPAPERS_PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * WHITEPAPERS_PAGE_SIZE;
  return {whitepapers: all.slice(start, start + WHITEPAPERS_PAGE_SIZE), page: currentPage, totalPages};
}

export async function getWhitepaperPaginationPaths() {
  const all = await getWhitepapers();
  return Array.from({length: Math.max(0, Math.ceil(all.length / WHITEPAPERS_PAGE_SIZE) - 1)}, (_, index) => {
    const page = index + 2;
    const start = (page - 1) * WHITEPAPERS_PAGE_SIZE;
    return {
      params: {page: String(page)},
      props: {
        pageData: {
          whitepapers: all.slice(start, start + WHITEPAPERS_PAGE_SIZE),
          page,
          totalPages: Math.ceil(all.length / WHITEPAPERS_PAGE_SIZE),
        } satisfies PaginatedWhitepapers,
      },
    };
  });
}

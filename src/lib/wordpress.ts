import type {
  WPPost,
  WPCategory,
  WPTag,
  WPMedia,
  WPPostsParams,
} from '@/types/wordpress';

const API = process.env.WORDPRESS_API || process.env.NEXT_PUBLIC_WORDPRESS_API || '';

async function wpFetch<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(`${API}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
  }

  const res = await fetch(url.toString(), {
    next: { revalidate: 3600 },
  }).catch((err: Error) => {
    throw new Error(`WordPress fetch error (¿SSL o conexión?): ${err.message} — ${url.toString()}`);
  });

  if (!res.ok) {
    throw new Error(`WordPress API error: ${res.status} ${res.statusText} — ${url.toString()}`);
  }

  return res.json() as Promise<T>;
}

export async function getPosts(params?: WPPostsParams): Promise<WPPost[]> {
  const query: Record<string, string> = {
    _embed: 'wp:featuredmedia,wp:term',
    per_page: String(params?.per_page ?? 10),
    page: String(params?.page ?? 1),
  };

  if (params?.categories?.length) {
    query.categories = params.categories.join(',');
  }
  if (params?.tags?.length) {
    query.tags = params.tags.join(',');
  }
  if (params?.search) {
    query.search = params.search;
  }

  return wpFetch<WPPost[]>('/posts', query);
}

export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  const posts = await wpFetch<WPPost[]>('/posts', {
    slug,
    _embed: 'wp:featuredmedia,wp:term',
  });
  return posts[0] ?? null;
}

export async function getCategories(): Promise<WPCategory[]> {
  return wpFetch<WPCategory[]>('/categories', { per_page: '50', hide_empty: 'true' });
}

export async function getTags(): Promise<WPTag[]> {
  return wpFetch<WPTag[]>('/tags', { per_page: '50', hide_empty: 'true' });
}

export async function getFeaturedMedia(id: number): Promise<WPMedia | null> {
  if (!id) return null;
  try {
    return await wpFetch<WPMedia>(`/media/${id}`);
  } catch {
    return null;
  }
}

export function getFeaturedImageUrl(post: WPPost): string | null {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  if (!media) return null;
  return (
    media.media_details?.sizes?.large?.source_url ||
    media.media_details?.sizes?.medium_large?.source_url ||
    media.source_url ||
    null
  );
}

export function getFeaturedImageAlt(post: WPPost): string {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  return media?.alt_text || post.title.rendered;
}

export function getPostCategories(post: WPPost): WPCategory[] {
  const terms = post._embedded?.['wp:term'];
  if (!terms) return [];
  return (terms[0] as WPCategory[]) ?? [];
}

export function formatDate(dateString: string, locale = 'es-CO'): string {
  return new Date(dateString).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

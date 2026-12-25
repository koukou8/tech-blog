import { getCollection, type CollectionEntry } from 'astro:content';
import { siteUrl } from './site-url';

export type Post = CollectionEntry<'blog'>;

export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function getTags(posts: Post[]) {
  return [...new Set(posts.flatMap((post) => post.data.tags))];
}

export const articleUrl = (post: Post) => siteUrl(`/articles/${post.id}/`);
export const tagUrl = (tag: string) => siteUrl(`/tags/${encodeURIComponent(tag)}/`);
export const labelFor = ({ data }: Post) =>
  data.journal?.label ?? data.category ?? data.tags[0] ?? '記事';

// Preserve the title as one plain string for metadata, feeds and search.
export function headlineParts({ title, journal }: Post['data']) {
  const parts: string[] = [];
  let rest = title;
  for (const marker of journal?.breakAfter ?? []) {
    const index = rest.indexOf(marker);
    if (index < 0) continue;
    const end = index + marker.length;
    parts.push(rest.slice(0, end));
    rest = rest.slice(end);
  }
  if (rest) parts.push(rest);
  return parts;
}

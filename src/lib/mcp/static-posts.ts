import { STATIC_POSTS } from "../../data/staticPosts";

// Adapt the shared static guide metadata for the public MCP tools.
export type StaticGuide = {
  slug: string;
  title: string;
  excerpt: string;
  published_at: string;
  url: string;
  tags: string[];
};

const BASE = "https://shivraj-enterprise.lovable.app/blog";

export const STATIC_GUIDES: StaticGuide[] = STATIC_POSTS.map((post) => ({
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt ?? "",
  published_at: post.published_at ?? "",
  url: `${BASE}/${post.slug}`,
  tags: (post.tags ?? []).map((tag) => tag.name),
}));

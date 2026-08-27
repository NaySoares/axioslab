import { posts } from "../data/posts";

export const getPostURLBySlug = (slug: string): string => {
  const post = posts.find((post) => post.slug === slug);
  return post ? post.url : "not-found";
}
import { INITIAL_POSTS, INITIAL_TAGS } from '../types/data';
import { IPost, ITag } from '../types/type';

const POSTS_KEY = 'th07_posts';
const TAGS_KEY = 'th07_tags';

export const getPosts = (): IPost[] => {
  const data = localStorage.getItem(POSTS_KEY);
  if (!data) {
    localStorage.setItem(POSTS_KEY, JSON.stringify(INITIAL_POSTS));
    return INITIAL_POSTS;
  }
  return JSON.parse(data);
};

export const savePosts = (posts: IPost[]) => {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
};

export const getTags = (): ITag[] => {
  const data = localStorage.getItem(TAGS_KEY);
  if (!data) {
    localStorage.setItem(TAGS_KEY, JSON.stringify(INITIAL_TAGS));
    return INITIAL_TAGS;
  }
  return JSON.parse(data);
};

export const saveTags = (tags: ITag[]) => {
  localStorage.setItem(TAGS_KEY, JSON.stringify(tags));
};

export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/([^0-9a-z-\s])/g, '')
    .replace(/(\s+)/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const incrementViewCount = (slug: string) => {
  const posts = getPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index !== -1) {
    posts[index].viewCount += 1;
    savePosts(posts);
  }
};

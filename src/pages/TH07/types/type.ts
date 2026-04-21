export interface ITag {
  name: string;
  slug: string;
}

export type PostStatus = 'Nháp' | 'Đã đăng';

export interface IPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  author: string;
  thumbnail: string;
  tags: string[];
  status: PostStatus;
  viewCount: number;
  createdAt: string;
}

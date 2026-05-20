export type Book = {
  id: string;
  title: string;
  author: string;
  description: string;
  coverImage: string;
  publishedAt: string;
  displayOrder: number;
  platform: string;
  kyoboUrl?: string;
  tags: string[];
};

export type BookStatus = 'available' | 'coming-soon' | 'archive';

export type Book = {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  description: string;
  coverImage: string;
  status: BookStatus;
  tags: string[];
};

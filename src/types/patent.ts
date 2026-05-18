export type PatentStatus = 'pending' | 'drafting';

export type Patent = {
  id: string;
  title: string;
  applicationInfo: string;
  summary: string;
  status: PatentStatus;
  category: string;
};

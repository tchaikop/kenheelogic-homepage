export type PatentStatus = 'registered' | 'pending' | 'preparing';

export type Patent = {
  id: string;
  title: string;
  registrationNumber: string;
  summary: string;
  status: PatentStatus;
  category: string;
};

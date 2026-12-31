export interface QuoteRequest {
  id: string;
  title: string;
  category: string;
  budgetAed: number;
  city: string;
  createdAt: string;
  quoteCount: number;
}

export const CATEGORIES = [
  'Cleaning',
  'AC Repair',
  'Plumbing',
  'Electrical',
  'Moving',
  'Painting',
] as const;
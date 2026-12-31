import { z } from 'zod';

export const ALLOWED_CATEGORIES = [
  'Cleaning',
  'AC Repair',
  'Plumbing',
  'Electrical',
  'Moving',
  'Painting',
] as const;

export const createRequestSchema = z.object({
  title: z.string().trim().min(5, 'Title must be at least 5 characters').max(120, 'Title is too long'),
  category: z.enum(ALLOWED_CATEGORIES, {
    errorMap: () => ({ message: 'Please select a valid category' }),
  }),
  budgetAed: z.coerce
    .number({ invalid_type_error: 'Budget must be a number' })
    .int('Budget must be a whole number in AED')
    .positive('Budget must be greater than 0 AED')
    .max(1000000, 'Budget seems unusually high'),
  city: z.string().trim().min(2, 'City is required').max(60, 'City name is too long'),
});
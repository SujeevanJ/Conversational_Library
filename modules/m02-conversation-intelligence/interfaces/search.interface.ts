import { z } from 'zod';

export interface SearchResult {
  entityId: string;
  entityType: 'call' | 'email';
  score: number;
  snippet?: string;
  title?: string;
  customerName?: string;
  agentName?: string;
  date?: string;
  duration?: string;
  sentiment?: 'Positive' | 'Neutral' | 'Negative';
  topics?: string[];
  overallScore?: number;
  channel?: 'call' | 'email';
}

export interface SearchQueryDto {
  query?: string;
  agent?: string;
  sentiment?: 'Positive' | 'Neutral' | 'Negative';
  topic?: string;
  channel?: 'call' | 'email';
  page?: number;
  limit?: number;
}

export interface SavedSearchDto {
  name: string;
  queryString?: string;
  filters?: Record<string, any>;
}

// Zod schemas using installed package dependency
export const SearchQuerySchema = z.object({
  query: z.string().optional().default(''),
  agent: z.string().optional().default(''),
  sentiment: z.enum(['Positive', 'Neutral', 'Negative', '']).optional(),
  topic: z.string().optional().default(''),
  channel: z.enum(['call', 'email', '']).optional(),
  page: z.preprocess((val) => Number(val) || 1, z.number().min(1)).optional().default(1),
  limit: z.preprocess((val) => Number(val) || 10, z.number().min(1)).optional().default(10),
});

export const SavedSearchSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  queryString: z.string().optional().default(''),
  filters: z.record(z.any()).optional().default({}),
});

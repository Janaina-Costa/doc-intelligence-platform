import { z } from 'zod';

export const ChatRequestSchema = z.object({
  question: z.string().min(3, 'Faça uma pergunta mais detalhada').max(1000),
  documentIds: z.array(z.string().uuid()).optional(),
});

export type ChatRequestInput = z.infer<typeof ChatRequestSchema>;

export const CitationSchema = z.object({
  documentId: z.string().uuid(),
  documentTitle: z.string(),
  chunkIndex: z.number(),
  excerpt: z.string(),
  similarity: z.number(),
});

export type Citation = z.infer<typeof CitationSchema>;

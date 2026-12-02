import { z } from 'zod';

export const DocumentStatusEnum = z.enum([
  'PENDING',
  'PROCESSING',
  'COMPLETED',
  'FAILED',
]);

export type DocumentStatus = z.infer<typeof DocumentStatusEnum>;

export const CreateDocumentSchema = z.object({
  title: z.string().min(3, 'O título deve ter pelo menos 3 caracteres').max(150),
  rawContent: z.string().min(20, 'O conteúdo deve ter pelo menos 20 caracteres'),
});

export type CreateDocumentInput = z.infer<typeof CreateDocumentSchema>;

export const DocumentExtractionSchema = z.object({
  suggestedCategory: z
    .string()
    .describe('Categoria principal do documento (ex: Legislação, Técnico, Financeiro, Histórico)'),
  summary: z
    .string()
    .describe('Resumo executivo objetivo em no máximo 3 frases'),
  entities: z
    .array(z.string())
    .describe('Nomes de pessoas, órgãos, leis ou conceitos-chave citados no texto'),
  referenceDate: z
    .string()
    .nullable()
    .describe('Data principal mencionada no documento (formato YYYY-MM-DD) ou null se não houver'),
});

export type DocumentExtraction = z.infer<typeof DocumentExtractionSchema>;

import { Logger } from '@nestjs/common';
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { PrismaService } from '../database/prisma.service.js';
import { DOCUMENT_QUEUE_NAME } from './queue.module.js';

export interface ProcessDocumentJobData {
  documentId: string;
}

@Processor(DOCUMENT_QUEUE_NAME)
export class DocumentProcessor extends WorkerHost {
  private readonly logger = new Logger(DocumentProcessor.name);

  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async process(job: Job<ProcessDocumentJobData>): Promise<void> {
    const { documentId } = job.data;
    this.logger.log('A iniciar processamento do documento  (job )...');

    try {
      await this.prisma.document.update({
        where: { id: documentId },
        data: { status: 'PROCESSING', errorMessage: null },
      });

      // Espaço reservado para: chunking, extração estruturada e embeddings
      await new Promise((resolve) => setTimeout(resolve, 300));

      await this.prisma.document.update({
        where: { id: documentId },
        data: { status: 'COMPLETED' },
      });

      this.logger.log('Documento  concluído com sucesso.');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro desconhecido no processamento';
      this.logger.error('Falha ao processar documento : ');

      await this.prisma.document.update({
        where: { id: documentId },
        data: { status: 'FAILED', errorMessage: message },
      });

      throw error;
    }
  }
}

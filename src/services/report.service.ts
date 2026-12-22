/**
 * Service de Relatórios
 * Gerencia envio de relatórios por e-mail e Telegram
 */

import { api } from '@/lib/api';
import { apiFetch } from '@/lib/http';

export interface ReportResponse {
  sucesso: boolean;
  mensagem?: string;
  erro?: string;
}

export const reportService = {
  /**
   * Envia relatório por e-mail
   */
  async sendEmailReport(): Promise<ReportResponse> {
    try {
      const response = await apiFetch(api.relatorio, {
        method: 'POST',
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.erro || 'Erro ao enviar relatório');
      }

      return result;
    } catch (error) {
      console.error('Erro ao enviar relatório por e-mail:', error);
      throw error;
    }
  },

  /**
   * Envia relatório para Telegram
   */
  async sendTelegramReport(): Promise<ReportResponse> {
    try {
      const response = await apiFetch(api.telegram, {
        method: 'POST',
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.erro || 'Erro ao enviar para Telegram');
      }

      return result;
    } catch (error) {
      console.error('Erro ao enviar relatório para Telegram:', error);
      throw error;
    }
  },
};

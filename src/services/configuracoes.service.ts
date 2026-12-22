/**
 * Service de Configurações
 * Gerencia as configurações de envio (Telegram e e-mail de relatórios).
 *
 * O token do Telegram NÃO é retornado pelo backend; apenas um booleano
 * indicando se ele está configurado.
 */

import { api } from '@/lib/api';
import { apiFetch } from '@/lib/http';

export interface Configuracoes {
  telegram_bot_token_configurado: boolean;
  telegram_chat_id: string;
  email_relatorio: string;
}

export interface SalvarConfiguracoesDTO {
  telegram_bot_token?: string;
  telegram_chat_id: string;
  email_relatorio: string;
}

export const configuracoesService = {
  /**
   * Busca as configurações atuais (admin).
   */
  async buscar(): Promise<Configuracoes> {
    const response = await apiFetch(api.configuracoes, { method: 'GET' });
    if (!response.ok) throw new Error('Erro ao carregar configurações.');
    return response.json();
  },

  /**
   * Salva as configurações (admin).
   * Envie telegram_bot_token apenas quando um novo token for informado.
   */
  async salvar(data: SalvarConfiguracoesDTO): Promise<void> {
    const response = await apiFetch(api.configuracoes, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.erro || 'Erro ao salvar configurações.');
  },
};

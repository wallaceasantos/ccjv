/**
 * Service de Pedidos de Oração
 * Centraliza todas as chamadas de API relacionadas a pedidos
 */

import { api } from '@/lib/api';
import { apiFetch } from '@/lib/http';

export type PedidoStatus = 'pending' | 'em_oracao' | 'answered' | 'archived';

export interface Pedido {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  categoria: 'pedido' | 'agradecimento' | 'testemunho';
  tema: string;
  oracao: string;
  status: PedidoStatus;
  lido: boolean;
  lgpd: boolean;
  data: string;
}

export type CreatePedidoDTO = Omit<Pedido, 'id' | 'data' | 'status' | 'lido'>;

export interface ApiResponse<T> {
  sucesso?: boolean;
  mensagem?: string;
  id?: number;
  erro?: string;
  data?: T;
}

export interface PedidoContadores {
  total: number;
  naoLidas: number;
  respondidas: number;
  agradecimentos: number;
  testemunhos: number;
}

export interface PedidosPaginados {
  itens: Pedido[];
  total: number;
  pagina: number;
  porPagina: number;
  totalPaginas: number;
  contadores: PedidoContadores;
}

export interface ListarPedidosParams {
  pagina?: number;
  porPagina?: number;
  busca?: string;
  lido?: 'todas' | 'lidas' | 'nao_lidas';
}

export const pedidosService = {
  /**
   * Lista pedidos paginados, com busca/filtro e contadores globais (admin).
   */
  async listar(opts: ListarPedidosParams = {}): Promise<PedidosPaginados> {
    const params = new URLSearchParams({ paginado: '1' });
    if (opts.pagina) params.set('pagina', String(opts.pagina));
    if (opts.porPagina) params.set('porPagina', String(opts.porPagina));
    if (opts.busca?.trim()) params.set('busca', opts.busca.trim());
    if (opts.lido && opts.lido !== 'todas') params.set('lido', opts.lido);

    const response = await apiFetch(`${api.pedidos}?${params.toString()}`, {
      method: 'GET',
    });

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw new Error('Não autorizado. Faça login.');
      }
      const body = await response.json().catch(() => null);
      const msg = body && (body.detalhe || body.erro);
      throw new Error(msg ? `Erro ao buscar pedidos: ${msg}` : `Erro ao buscar pedidos: ${response.status}`);
    }

    return response.json();
  },

  /**
   * Busca todos os pedidos (apenas admin autenticado). Usado na exportação CSV.
   */
  async getAll(): Promise<Pedido[]> {
  
  
  const response = await apiFetch(api.pedidos, {
    method: 'GET',
  });
  
  
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error('Não autorizado. Faça login.');
    }
    const body = await response.json().catch(() => null);
    const msg = body && (body.detalhe || body.erro);
    throw new Error(msg ? `Erro ao buscar pedidos: ${msg}` : `Erro ao buscar pedidos: ${response.status}`);
  }

  return response.json();
},

  /**
   * Cria um novo pedido de oração
   */
  async create(data: CreatePedidoDTO): Promise<ApiResponse<Pedido>> {
    try {
      const response = await apiFetch(api.pedidos, {
        method: 'POST',
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.erro || 'Erro ao criar pedido');
      }

      return result;
    } catch (error) {
      console.error('Erro ao criar pedido:', error);
      throw error;
    }
  },

  /**
   * Deleta um pedido (apenas admin autenticado)
   */
  async delete(id: number): Promise<ApiResponse<void>> {
    
    
    try {
      const response = await apiFetch(`${api.pedidos}?id=${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error('Acesso não autorizado. Faça login.');
        }
        throw new Error(result.erro || 'Erro ao deletar pedido');
      }

      return result;
    } catch (error) {
      console.error('Erro ao deletar pedido:', error);
      throw error;
    }
  },

  /**
   * Marca um pedido como lido/não lido (admin).
   */
  async marcarLido(id: number, lido: boolean): Promise<ApiResponse<void>> {
    const response = await apiFetch(`${api.pedidos}?acao=marcar_lido`, {
      method: 'POST',
      body: JSON.stringify({ id, lido }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.erro || 'Erro ao marcar como lido.');
    return result;
  },

  /**
   * Altera o status de um pedido (admin).
   */
  async marcarStatus(id: number, status: PedidoStatus): Promise<ApiResponse<void>> {
    const response = await apiFetch(`${api.pedidos}?acao=marcar_status`, {
      method: 'POST',
      body: JSON.stringify({ id, status }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.erro || 'Erro ao alterar status.');
    return result;
  },

  /**
   * Marca todos os pedidos como lidos (admin).
   */
  async marcarTodasLidas(): Promise<ApiResponse<void>> {
    const response = await apiFetch(`${api.pedidos}?acao=marcar_todas_lidas`, {
      method: 'POST',
      body: JSON.stringify({}),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.erro || 'Erro ao marcar todas como lidas.');
    return result;
  },
};

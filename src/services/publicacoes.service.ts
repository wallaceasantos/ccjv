/**
 * Service de Publicações (mensagens, estudos e artigos).
 * Centraliza todas as chamadas de API relacionadas a conteúdos.
 */

import { api } from '@/lib/api';
import { apiFetch } from '@/lib/http';
import type { AnexoPublicacao } from '@/lib/anexos';

export type { AnexoPublicacao } from '@/lib/anexos';

export type PublicacaoTipo = 'mensagem' | 'estudo' | 'artigo';
export type PublicacaoStatus = 'rascunho' | 'publicado';

export interface Publicacao {
  id: number;
  slug: string;
  tipo: PublicacaoTipo;
  titulo: string;
  categoria: string;
  autor: string;
  resumo: string;
  conteudo?: string;
  imagem_capa: string;
  video_url: string;
  destaque: boolean;
  status: PublicacaoStatus;
  visualizacoes: number;
  data_publicacao: string;
  anexos?: AnexoPublicacao[];
}

export interface PublicacaoDTO {
  tipo: PublicacaoTipo;
  titulo: string;
  categoria: string;
  autor: string;
  resumo: string;
  conteudo: string;
  imagem_capa: string;
  video_url: string;
  destaque: boolean;
  status: PublicacaoStatus;
  data_publicacao?: string;
}

export interface ApiResponse {
  sucesso?: boolean;
  mensagem?: string;
  erro?: string;
  id?: number;
  slug?: string;
}

export const publicacoesService = {
  /**
   * Lista publicações públicas (ou todas, se admin).
   */
  async listar(opts: { tipo?: PublicacaoTipo; categoria?: string; busca?: string; admin?: boolean } = {}): Promise<Publicacao[]> {
    const params = new URLSearchParams();
    if (opts.tipo) params.set('tipo', opts.tipo);
    if (opts.categoria) params.set('categoria', opts.categoria);
    if (opts.busca) params.set('busca', opts.busca);
    if (opts.admin) params.set('admin', '1');

    const qs = params.toString();
    const url = api.publicacoes + (qs ? `?${qs}` : '');

    const response = await apiFetch(url, { method: 'GET' });
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw new Error('Não autorizado. Faça login.');
      }
      throw new Error('Erro ao buscar publicações.');
    }
    return response.json();
  },

  /**
   * Busca uma publicação pública pelo slug.
   */
  async porSlug(slug: string): Promise<Publicacao> {
    const response = await apiFetch(`${api.publicacoes}?slug=${encodeURIComponent(slug)}`, { method: 'GET' });
    if (!response.ok) throw new Error('Publicação não encontrada.');
    return response.json();
  },

  /**
   * Busca uma publicação pelo id (admin, inclui rascunhos).
   */
  async porId(id: number): Promise<Publicacao> {
    const response = await apiFetch(`${api.publicacoes}?id=${id}`, { method: 'GET' });
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw new Error('Não autorizado. Faça login.');
      }
      throw new Error('Publicação não encontrada.');
    }
    return response.json();
  },

  /**
   * Cria uma nova publicação (admin).
   */
  async criar(data: PublicacaoDTO): Promise<ApiResponse> {
    const response = await apiFetch(api.publicacoes, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.erro || 'Erro ao criar publicação.');
    return result;
  },

  /**
   * Atualiza uma publicação (admin).
   */
  async atualizar(id: number, data: PublicacaoDTO): Promise<ApiResponse> {
    const response = await apiFetch(`${api.publicacoes}?id=${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.erro || 'Erro ao atualizar publicação.');
    return result;
  },

  /**
   * Remove uma publicação (admin).
   */
  async remover(id: number): Promise<ApiResponse> {
    const response = await apiFetch(`${api.publicacoes}?id=${id}`, { method: 'DELETE' });
    const result = await response.json();
    if (!response.ok) throw new Error(result.erro || 'Erro ao remover publicação.');
    return result;
  },
};

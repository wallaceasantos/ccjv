import { pedidosService } from '@/services/pedidos.service';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mockFetch = vi.fn();

beforeEach(() => {
  vi.stubGlobal('fetch', mockFetch);
  localStorage.clear();
  mockFetch.mockReset();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('pedidosService', () => {
  describe('getAll', () => {
    it('deve retornar a lista de pedidos', async () => {
      const pedidos = [
        {
          id: 1,
          nome: 'João',
          email: 'joao@x.com',
          telefone: '',
          categoria: 'pedido',
          tema: 'Saúde/Cura',
          oracao: 'Oração',
          lgpd: true,
          data: '2026-01-01',
        },
      ];
      mockFetch.mockResolvedValue({ ok: true, json: async () => pedidos });

      const result = await pedidosService.getAll();

      expect(result).toEqual(pedidos);
    });

    it('deve lançar erro em 401', async () => {
      mockFetch.mockResolvedValue({ ok: false, status: 401 });

      await expect(pedidosService.getAll()).rejects.toThrow('Não autorizado. Faça login.');
    });
  });

  describe('create', () => {
    it('deve criar um pedido e retornar sucesso', async () => {
      mockFetch.mockResolvedValue({ ok: true, json: async () => ({ sucesso: true, id: 1 }) });

      const result = await pedidosService.create({
        nome: 'João',
        email: 'joao@x.com',
        telefone: '',
        categoria: 'pedido',
        tema: 'Saúde/Cura',
        oracao: 'Minha oração',
        lgpd: true,
      });

      expect(result.sucesso).toBe(true);
    });
  });

  describe('delete', () => {
    it('deve deletar um pedido e retornar sucesso', async () => {
      mockFetch.mockResolvedValue({ ok: true, json: async () => ({ sucesso: true }) });

      const result = await pedidosService.delete(1);

      expect(result.sucesso).toBe(true);
    });
  });
});

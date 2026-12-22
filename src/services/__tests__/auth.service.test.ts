import { authService } from '@/services/auth.service';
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

describe('authService', () => {
  describe('login', () => {
    it('deve retornar sucesso sem gravar controle de segurança no localStorage', async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        json: async () => ({ sucesso: true, mensagem: 'Login realizado' }),
      });

      const result = await authService.login({ usuario: 'admin', senha: '123' });

      expect(result.sucesso).toBe(true);
      expect(localStorage.getItem('isAdminAuthenticated')).toBeNull();
      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ method: 'POST', credentials: 'include' })
      );
    });

    it('deve retornar erro quando sucesso é false', async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        json: async () => ({ sucesso: false, erro: 'Usuário ou senha incorretos' }),
      });

      const result = await authService.login({ usuario: 'admin', senha: 'errada' });

      expect(result.sucesso).toBe(false);
    });

    it('deve retornar erro de conexão quando fetch falha', async () => {
      mockFetch.mockRejectedValue(new Error('network error'));

      const result = await authService.login({ usuario: 'admin', senha: '123' });

      expect(result.sucesso).toBe(false);
      expect(result.erro).toBe('Erro de conexão com o servidor');
    });
  });

  describe('logout', () => {
    it('deve chamar o endpoint de logout no servidor', async () => {
      mockFetch.mockResolvedValue({ ok: true, json: async () => ({ sucesso: true }) });

      await authService.logout();

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/auth/logout'),
        expect.objectContaining({ method: 'POST', credentials: 'include' })
      );
    });
  });

  describe('checkSession', () => {
    it('deve retornar true quando o backend informa logado', async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        json: async () => ({ logado: true }),
      });

      await expect(authService.checkSession()).resolves.toBe(true);
    });

    it('deve retornar false quando o backend informa deslogado', async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        json: async () => ({ logado: false }),
      });

      await expect(authService.checkSession()).resolves.toBe(false);
    });

    it('deve retornar false quando a chamada falha', async () => {
      mockFetch.mockRejectedValue(new Error('network error'));

      await expect(authService.checkSession()).resolves.toBe(false);
    });
  });

  describe('alterarSenha', () => {
    it('deve chamar o endpoint de troca de senha e retornar sucesso', async () => {
      mockFetch.mockResolvedValue({
        ok: true,
        json: async () => ({ sucesso: true, mensagem: 'Senha alterada com sucesso.' }),
      });

      const result = await authService.alterarSenha({
        senha_atual: 'S100cem%',
        nova_senha: 'NovaSenha123',
      });

      expect(result.sucesso).toBe(true);
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/auth/senha'),
        expect.objectContaining({ method: 'POST', credentials: 'include' })
      );
    });

    it('deve retornar o erro do backend quando a resposta não é ok', async () => {
      mockFetch.mockResolvedValue({
        ok: false,
        json: async () => ({ sucesso: false, erro: 'Senha atual incorreta.' }),
      });

      const result = await authService.alterarSenha({
        senha_atual: 'errada',
        nova_senha: 'NovaSenha123',
      });

      expect(result.sucesso).toBe(false);
      expect(result.erro).toBe('Senha atual incorreta.');
    });

    it('deve retornar erro de conexão quando fetch falha', async () => {
      mockFetch.mockRejectedValue(new Error('network error'));

      const result = await authService.alterarSenha({
        senha_atual: 'S100cem%',
        nova_senha: 'NovaSenha123',
      });

      expect(result.sucesso).toBe(false);
      expect(result.erro).toBe('Erro de conexão com o servidor');
    });
  });
});

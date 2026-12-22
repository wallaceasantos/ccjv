/**
 * Service de Autenticação
 * Gerencia login, logout e verificação de sessão.
 *
 * Importante: o localStorage NÃO é usado para controle de segurança.
 * A sessão é validada no servidor (cookie ccjv_session, HttpOnly).
 */

import { api } from '@/lib/api';
import { apiFetch } from '@/lib/http';

export interface LoginDTO {
  usuario: string;
  senha: string;
}

export interface LoginResponse {
  sucesso: boolean;
  mensagem?: string;
  erro?: string;
}

export const authService = {
  /**
   * Realiza login do administrador
   */
  async login(data: LoginDTO): Promise<LoginResponse> {
  try {
    
    const response = await apiFetch(api.login, {
      method: 'POST',
      body: JSON.stringify(data),
    });

    
    const result = await response.json();
    
    // O cookie de sessão (ccjv_session) é gravado pelo navegador automaticamente.
    return result;
  } catch (error) {
    console.error('Erro ao fazer login:', error);
    return { 
      sucesso: false, 
      erro: 'Erro de conexão com o servidor' 
    };
  }
},

  /**
   * Faz logout do administrador
   * Encerra a sessão no servidor
   */
  async logout(): Promise<void> {
    try {
      await apiFetch(api.logout, { method: 'POST' });
    } catch (error) {
      console.error('Erro ao encerrar a sessão:', error);
    }
  },

  /**
   * Verifica a sessão com o backend
   * Útil para validar se o cookie ainda é válido
   */
  async checkSession(): Promise<boolean> {
    try {
      const response = await apiFetch(api.sessao, { method: 'GET' });
      if (!response.ok) return false;
      const data = await response.json();
      return data?.logado === true;
    } catch {
      return false;
    }
  },

  /**
   * Altera a senha do administrador logado.
   */
  async alterarSenha(data: {
    senha_atual: string;
    nova_senha: string;
  }): Promise<LoginResponse> {
    try {
      const response = await apiFetch(api.alterarSenha, {
        method: 'POST',
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) {
        return { sucesso: false, erro: result?.erro || 'Erro ao alterar senha.' };
      }
      return result;
    } catch (error) {
      console.error('Erro ao alterar senha:', error);
      return { sucesso: false, erro: 'Erro de conexão com o servidor' };
    }
  },
};

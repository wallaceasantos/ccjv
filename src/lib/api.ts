/**
 * API Endpoints
 * Centraliza todas as URLs da API para facilitar manutenção
 */

import { config } from './config';

export const api = Object.freeze({
  // Endpoints da API (Route Handlers do Next)
  pedidos: `${config.apiUrl}/pedidos`,
  publicacoes: `${config.apiUrl}/publicacoes`,
  anexos: `${config.apiUrl}/anexos`,
  login: `${config.apiUrl}/auth/login`,
  telegram: `${config.apiUrl}/relatorios/telegram`,
  relatorio: `${config.apiUrl}/relatorios/email`,
  liveStatus: `${config.apiUrl}/live`,
  configuracoes: `${config.apiUrl}/configuracoes`,
  sessao: `${config.apiUrl}/auth/session`,
  logout: `${config.apiUrl}/auth/logout`,
  alterarSenha: `${config.apiUrl}/auth/senha`,
  
  // URLs externas
  youtube: {
    channel: config.youtubeChannel,
    getEmbedUrl: (videoId?: string) => {
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
      return `https://www.youtube.com/embed/live_stream?channel=${config.youtubeChannel}`;
    },
  },
  
  // Redes sociais
  social: {
    facebook: 'https://www.facebook.com/ccjv.oficial/',
    instagram: 'https://www.instagram.com/ccjv.oficial/',
    youtube: 'https://www.youtube.com/@igrejacomunidadecristajesu8991',
  },
});

// Tipos
export type ApiEndpoint = keyof typeof api;

import { reportService } from '@/services/report.service';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mockFetch = vi.fn();

beforeEach(() => {
  vi.stubGlobal('fetch', mockFetch);
  mockFetch.mockReset();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('reportService', () => {
  it('deve enviar relatório por e-mail', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ sucesso: true, mensagem: 'Relatório enviado' }),
    });

    const result = await reportService.sendEmailReport();

    expect(result.sucesso).toBe(true);
    expect(mockFetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ method: 'POST' })
    );
  });

  it('deve enviar relatório para Telegram', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ sucesso: true, mensagem: 'Relatório enviado' }),
    });

    const result = await reportService.sendTelegramReport();

    expect(result.sucesso).toBe(true);
  });
});

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Vlibras from "@/components/vlibras";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

afterEach(() => {
  cleanup();
  delete window.VLibras;
  delete window.VLibrasWidget;
  document
    .querySelectorAll('script[src*="vlibras"]')
    .forEach((script) => script.remove());
});

describe("Vlibras", () => {
  it("instancia o widget e abre o painel quando o plugin já foi carregado", () => {
    const widget = vi.fn();
    const open = vi.fn();
    window.VLibras = {
      Widget: widget as unknown as new (url: string) => unknown,
    };
    window.VLibrasWidget = { open };

    render(<Vlibras />);
    fireEvent.click(
      screen.getByRole("button", {
        name: /Ativar acessibilidade em Libras/i,
      }),
    );

    expect(widget).toHaveBeenCalledWith("https://vlibras.gov.br/app");
    expect(open).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Libras ativo")).toBeInTheDocument();
  });

  it("carrega o script do VLibras sob demanda e abre o widget ao carregar", async () => {
    const widget = vi.fn();
    const open = vi.fn();

    render(<Vlibras />);
    fireEvent.click(
      screen.getByRole("button", {
        name: /Ativar acessibilidade em Libras/i,
      }),
    );

    const script = document.querySelector<HTMLScriptElement>(
      'script[src="https://vlibras.gov.br/app/vlibras-plugin.js"]',
    );
    expect(script).not.toBeNull();

    window.VLibras = {
      Widget: widget as unknown as new (url: string) => unknown,
    };
    window.VLibrasWidget = { open };

    await act(async () => {
      script?.onload?.(new Event("load"));
    });

    expect(widget).toHaveBeenCalledWith("https://vlibras.gov.br/app");
    expect(open).toHaveBeenCalledTimes(1);
  });
});

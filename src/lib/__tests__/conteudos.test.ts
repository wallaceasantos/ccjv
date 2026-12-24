import { describe, expect, it } from "vitest";
import {
  CONTEUDOS_POR_PAGINA,
  hrefConteudos,
  montarWhereConteudos,
  normalizarFiltrosConteudos,
} from "@/lib/conteudos";

describe("normalizarFiltrosConteudos", () => {
  it("aceita apenas tipos válidos", () => {
    expect(normalizarFiltrosConteudos({ tipo: "estudo" }).tipo).toBe("estudo");
    expect(
      normalizarFiltrosConteudos({ tipo: "invalido" }).tipo,
    ).toBeUndefined();
  });

  it("apara e limita busca e categoria", () => {
    const resultados = normalizarFiltrosConteudos({
      busca: `  ${"a".repeat(150)}  `,
      categoria: `  ${"b".repeat(150)}  `,
    });

    expect(resultados.busca).toBe("a".repeat(100));
    expect(resultados.categoria).toBe("b".repeat(100));
  });

  it("normaliza a página", () => {
    expect(normalizarFiltrosConteudos({ pagina: "3" }).pagina).toBe(3);
    expect(normalizarFiltrosConteudos({ pagina: "2.9" }).pagina).toBe(2);
    expect(normalizarFiltrosConteudos({ pagina: "0" }).pagina).toBe(1);
    expect(normalizarFiltrosConteudos({ pagina: "-2" }).pagina).toBe(1);
    expect(normalizarFiltrosConteudos({ pagina: "abc" }).pagina).toBe(1);
    expect(normalizarFiltrosConteudos({}).pagina).toBe(1);
  });
});

describe("montarWhereConteudos", () => {
  it("filtra apenas publicados por padrão", () => {
    expect(montarWhereConteudos(normalizarFiltrosConteudos({}))).toEqual({
      status: "publicado",
    });
  });

  it("aplica tipo e categoria", () => {
    const where = montarWhereConteudos(
      normalizarFiltrosConteudos({ tipo: "mensagem", categoria: "Fé" }),
    );

    expect(where).toMatchObject({
      status: "publicado",
      tipo: "mensagem",
      categoria: "Fé",
    });
  });

  it("busca em título, resumo, conteúdo, categoria e autor", () => {
    const where = montarWhereConteudos(
      normalizarFiltrosConteudos({ busca: "oração" }),
    );

    expect(where.OR).toHaveLength(5);
    expect(where.OR).toEqual(
      expect.arrayContaining([
        { titulo: { contains: "oração", mode: "insensitive" } },
        { resumo: { contains: "oração", mode: "insensitive" } },
        { conteudo: { contains: "oração", mode: "insensitive" } },
        { categoria: { contains: "oração", mode: "insensitive" } },
        { autor: { contains: "oração", mode: "insensitive" } },
      ]),
    );
  });
});

describe("hrefConteudos", () => {
  it("retorna a rota base sem parâmetros padrão", () => {
    expect(hrefConteudos()).toBe("/conteudos");
    expect(hrefConteudos({ tipo: "todos", pagina: 1 })).toBe("/conteudos");
    expect(hrefConteudos({ busca: "   ", categoria: "  " })).toBe("/conteudos");
  });

  it("monta os parâmetros preservando filtros e página", () => {
    const href = hrefConteudos({
      tipo: "estudo",
      busca: "fé & esperança",
      categoria: "Família",
      pagina: 2,
    });

    expect(href.startsWith("/conteudos?")).toBe(true);
    const params = new URLSearchParams(href.split("?")[1]);
    expect(params.get("tipo")).toBe("estudo");
    expect(params.get("busca")).toBe("fé & esperança");
    expect(params.get("categoria")).toBe("Família");
    expect(params.get("pagina")).toBe("2");
  });

  it("ignora tipo inválido", () => {
    expect(hrefConteudos({ tipo: "qualquer" })).toBe("/conteudos");
  });
});

describe("constantes", () => {
  it("define um tamanho de página positivo", () => {
    expect(CONTEUDOS_POR_PAGINA).toBeGreaterThan(0);
  });
});

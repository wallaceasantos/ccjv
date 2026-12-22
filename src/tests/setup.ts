import '@testing-library/jest-dom';

// O Node 26 expõe um localStorage global experimental que fica indefinido sem
// --localstorage-file; o jsdom não sobrescreve esse global. Garantimos um
// storage em memória para que os testes de serviços possam usá-lo.
if (typeof window !== 'undefined' && typeof window.localStorage === 'undefined') {
  const dados = new Map<string, string>();

  const armazenamento: Storage = {
    get length() {
      return dados.size;
    },
    clear: () => dados.clear(),
    getItem: (chave) => (dados.has(chave) ? (dados.get(chave) ?? null) : null),
    key: (indice) => Array.from(dados.keys())[indice] ?? null,
    removeItem: (chave) => {
      dados.delete(chave);
    },
    setItem: (chave, valor) => {
      dados.set(chave, String(valor));
    },
  };

  Object.defineProperty(window, 'localStorage', {
    value: armazenamento,
    configurable: true,
  });
  Object.defineProperty(globalThis, 'localStorage', {
    value: armazenamento,
    configurable: true,
  });
}

// Mock para window.matchMedia
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    }),
  });

  // Mock para IntersectionObserver
  window.IntersectionObserver = class {
    root = null;
    rootMargin = '';
    thresholds: ReadonlyArray<number> = [];
    constructor() {}
    disconnect() {}
    observe() {}
    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
    unobserve() {}
  } as unknown as typeof IntersectionObserver;
}

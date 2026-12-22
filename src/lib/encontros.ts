export interface Encontro {
  diaSemana: number; // 0 = domingo
  diaLabel: string;
  hora: string;
  minutos: number;
  titulo: string;
  href: string;
}

export const ENCONTROS: Encontro[] = [
  {
    diaSemana: 0,
    diaLabel: "Domingo",
    hora: "18h30",
    minutos: 18 * 60 + 30,
    titulo: "Culto de Celebração",
    href: "/agenda",
  },
  {
    diaSemana: 2,
    diaLabel: "Terça-feira",
    hora: "15h00",
    minutos: 15 * 60,
    titulo: "Tarde da Vitória",
    href: "/agenda",
  },
  {
    diaSemana: 4,
    diaLabel: "Quinta-feira",
    hora: "19h00",
    minutos: 19 * 60,
    titulo: "Cura e Libertação",
    href: "/agenda",
  },
  {
    diaSemana: 6,
    diaLabel: "Sábado",
    hora: "19h00",
    minutos: 19 * 60,
    titulo: "Campanha do Resgate",
    href: "/agenda",
  },
];

const DIAS = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
];

const SEMANA: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export interface ProximoEncontro {
  diaLabel: string;
  hora: string;
  titulo: string;
  hoje: boolean;
}

/**
 * Calcula o próximo encontro no fuso de Manaus. A página inicial é dinâmica,
 * então o valor é recalculado a cada requisição.
 */
export function proximoEncontro(agora = new Date()): ProximoEncontro {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Manaus",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(agora);

  const weekday = partes.find((parte) => parte.type === "weekday")?.value ?? "Sun";
  const hour = Number(partes.find((parte) => parte.type === "hour")?.value ?? 0);
  const minute = Number(partes.find((parte) => parte.type === "minute")?.value ?? 0);
  const diaAtual = SEMANA[weekday] ?? 0;
  const minutosAtuais = diaAtual * 1440 + hour * 60 + minute;

  let escolhido = ENCONTROS[0];
  let menorDiferenca = Number.POSITIVE_INFINITY;

  for (const encontro of ENCONTROS) {
    const minutosEncontro = encontro.diaSemana * 1440 + encontro.minutos;
    let diferenca = minutosEncontro - minutosAtuais;
    if (diferenca < 0) diferenca += 7 * 1440;

    if (diferenca < menorDiferenca) {
      menorDiferenca = diferenca;
      escolhido = encontro;
    }
  }

  const dia = (diaAtual + Math.floor(menorDiferenca / 1440)) % 7;
  const hoje = menorDiferenca < 1440;

  return {
    diaLabel: hoje ? "Hoje" : (DIAS[dia] ?? escolhido.diaLabel),
    hora: escolhido.hora,
    titulo: escolhido.titulo,
    hoje,
  };
}

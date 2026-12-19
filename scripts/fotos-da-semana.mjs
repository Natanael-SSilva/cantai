#!/usr/bin/env node
/**
 * Fotos da semana do Versículo do Dia.
 *
 * Gera fotos/AAAA-Wnn.json (semana ISO, segunda a domingo) com 7 fotos de
 * paisagem do Unsplash, uma por dia, para a semana atual e as 2 seguintes —
 * só as que ainda não existem. Apaga semanas com mais de 4 semanas.
 *
 * O app baixa esse JSON uma vez por semana e guarda as fotos no aparelho:
 * a API do Unsplash é chamada só aqui (7 vezes por semana, no total), e a
 * chave nunca vai para o app.
 *
 * Uso: UNSPLASH_ACCESS_KEY=... node scripts/fotos-da-semana.mjs
 */
import { readdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const PASTA = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'fotos');
const UTM = 'utm_source=cantai&utm_medium=referral';
const SEMANAS_A_FRENTE = 2;
const SEMANAS_GUARDADAS = 4;

/** Um tema por dia da semana (segunda → domingo), sempre paisagens. */
export const TEMAS = [
  'mountains sunrise',
  'forest light',
  'ocean waves sunset',
  'field flowers sky',
  'lake reflection mountain',
  'waterfall nature',
  'golden hour meadow',
];

/** Semana ISO 8601 de uma data: { ano, semana, chave: "2026-W52" }. */
export function semanaIso(data) {
  const d = new Date(Date.UTC(data.getFullYear(), data.getMonth(), data.getDate()));
  const diaSemana = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - diaSemana);
  const inicioAno = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const semana = Math.ceil(((d - inicioAno) / 86400000 + 1) / 7);
  const ano = d.getUTCFullYear();
  return { ano, semana, chave: `${ano}-W${String(semana).padStart(2, '0')}` };
}

const somarDias = (data, dias) => new Date(data.getFullYear(), data.getMonth(), data.getDate() + dias);

/** Converte a resposta da API no formato que o app usa. */
export function paraFoto(p) {
  const base = p.urls.raw;
  const sep = base.includes('?') ? '&' : '?';
  return {
    id: p.id,
    // Mantém o ixid da URL original (exigência do Unsplash) e pede o recorte vertical.
    url: `${base}${sep}w=1080&h=1920&fit=crop&crop=entropy&q=80&fm=jpg`,
    cor: p.color ?? '#0D2B18',
    descricao: p.alt_description ?? '',
    autor: p.user?.name ?? 'Unsplash',
    autorUrl: `${p.user?.links?.html ?? 'https://unsplash.com'}?${UTM}`,
    fotoUrl: `${p.links?.html ?? 'https://unsplash.com'}?${UTM}`,
  };
}

async function buscarFotos(chave, tema, quantidade) {
  const url =
    'https://api.unsplash.com/photos/random' +
    `?query=${encodeURIComponent(tema)}&orientation=portrait&content_filter=high&count=${quantidade}`;
  const res = await fetch(url, {
    headers: { Authorization: `Client-ID ${chave}`, 'Accept-Version': 'v1' },
  });
  if (!res.ok) throw new Error(`Unsplash respondeu ${res.status} para "${tema}"`);
  return res.json();
}

async function idsRecentes() {
  const ids = new Set();
  for (const nome of await readdir(PASTA).catch(() => [])) {
    if (!nome.endsWith('.json')) continue;
    const dados = JSON.parse(await readFile(path.join(PASTA, nome), 'utf8'));
    for (const f of dados.fotos ?? []) ids.add(f.id);
  }
  return ids;
}

async function main() {
  const chave = process.env.UNSPLASH_ACCESS_KEY;
  if (!chave) throw new Error('Defina UNSPLASH_ACCESS_KEY.');
  const hoje = new Date();
  const usados = await idsRecentes();
  const existentes = new Set(await readdir(PASTA).catch(() => []));

  for (let s = 0; s <= SEMANAS_A_FRENTE; s++) {
    const { chave: semana } = semanaIso(somarDias(hoje, 7 * s));
    const arquivo = `${semana}.json`;
    if (existentes.has(arquivo)) continue;

    const fotos = [];
    for (const tema of TEMAS) {
      // Pede algumas opções e fica com a primeira que não foi usada nem é paga.
      const opcoes = await buscarFotos(chave, tema, 5);
      const escolhida = opcoes.find(p => !p.premium && !p.plus && p.urls?.raw && !usados.has(p.id));
      if (!escolhida) throw new Error(`Nenhuma foto nova para "${tema}"`);
      usados.add(escolhida.id);
      fotos.push({ tema, ...paraFoto(escolhida) });
    }
    const conteudo = { semana, geradoEm: new Date().toISOString(), fotos };
    await writeFile(path.join(PASTA, arquivo), JSON.stringify(conteudo, null, 2) + '\n');
    console.log(`gerado fotos/${arquivo}`);
  }

  const maisAntiga = semanaIso(somarDias(hoje, -7 * SEMANAS_GUARDADAS)).chave;
  for (const nome of existentes) {
    if (/^\d{4}-W\d{2}\.json$/.test(nome) && nome.slice(0, 8) < maisAntiga) {
      await unlink(path.join(PASTA, nome));
      console.log(`apagado fotos/${nome}`);
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(err => {
    console.error(err.message);
    process.exit(1);
  });
}

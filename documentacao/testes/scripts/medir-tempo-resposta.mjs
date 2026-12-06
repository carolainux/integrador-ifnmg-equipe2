// Mede o tempo de resposta das rotas da API usadas pelas telas de acompanhamento.
// Uso (com o backend rodando):
//   EMAIL=seu@email SENHA=suasenha node documentacao/testes/scripts/medir-tempo-resposta.mjs
// Opcional: API=http://localhost:3000/api  REPETICOES=50  PLANTACAO_ID=<id>
// Resultado: tabela no terminal e CSV em documentacao/testes/dados/.

import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const API = process.env.API || 'http://localhost:3000/api';
const REPETICOES = Number(process.env.REPETICOES) || 50;
const AQUECIMENTO = 3;
const { EMAIL, SENHA } = process.env;

if (!EMAIL || !SENHA) {
  console.error('Informe EMAIL e SENHA. Exemplo: EMAIL=voce@email SENHA=senha node documentacao/testes/scripts/medir-tempo-resposta.mjs');
  process.exit(1);
}

async function requisitar(caminho, opcoes = {}) {
  const inicio = performance.now();
  const resposta = await fetch(`${API}${caminho}`, opcoes);
  const corpo = await resposta.text();
  const ms = performance.now() - inicio;
  if (!resposta.ok) throw new Error(`${caminho}: HTTP ${resposta.status} ${corpo.slice(0, 120)}`);
  return { ms, dados: corpo ? JSON.parse(corpo) : null };
}

function percentil(valores, p) {
  const ordenados = [...valores].sort((a, b) => a - b);
  const i = Math.min(ordenados.length - 1, Math.ceil((p / 100) * ordenados.length) - 1);
  return ordenados[i];
}

const login = await requisitar('/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, senha: SENHA })
});
const token = login.dados.token;
const comToken = { headers: { Authorization: `Bearer ${token}` } };

const usuarioId = login.dados.usuario.id;
const plantacoes = (await requisitar(`/plantacoes/usuario/${usuarioId}`, comToken)).dados;
const plantacaoId = process.env.PLANTACAO_ID || (plantacoes[0] && plantacoes[0].id);
if (!plantacaoId) throw new Error('Nenhuma plantação encontrada para este usuário.');

const rotas = [
  ['Login', '/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, senha: SENHA })
  }],
  ['Plantações do usuário (painel)', `/plantacoes/usuario/${usuarioId}`, comToken],
  ['Última leitura (painel e detalhe)', `/leituras/dashboard/${plantacaoId}`, comToken],
  ['Situação da plantação', `/alertas/resumo/${plantacaoId}`, comToken],
  ['Alertas do usuário', `/alertas/usuario/${usuarioId}`, comToken],
  ['Gráfico 24 h', `/leituras/plantacao/${plantacaoId}?periodo=24h`, comToken],
  ['Gráfico 7 dias', `/leituras/plantacao/${plantacaoId}?periodo=7d`, comToken],
  ['Gráfico 30 dias', `/leituras/plantacao/${plantacaoId}?periodo=30d`, comToken]
];

const linhas = [['rota', 'caminho', 'n', 'min_ms', 'mediana_ms', 'p95_ms', 'max_ms']];
console.log(`API: ${API} | repetições por rota: ${REPETICOES} | plantação: ${plantacaoId}\n`);

for (const [nome, caminho, opcoes] of rotas) {
  for (let i = 0; i < AQUECIMENTO; i++) await requisitar(caminho, opcoes);
  const tempos = [];
  for (let i = 0; i < REPETICOES; i++) tempos.push((await requisitar(caminho, opcoes)).ms);
  const r = [Math.min(...tempos), percentil(tempos, 50), percentil(tempos, 95), Math.max(...tempos)].map(v => v.toFixed(1));
  linhas.push([nome, caminho.replace(usuarioId, ':usuario_id').replace(plantacaoId, ':plantacao_id'), REPETICOES, ...r]);
  console.log(`${nome.padEnd(36)} mediana ${r[1].padStart(7)} ms | p95 ${r[2].padStart(7)} ms | máx ${r[3].padStart(7)} ms`);
}

const pasta = join(dirname(fileURLToPath(import.meta.url)), '..', 'dados');
mkdirSync(pasta, { recursive: true });
const data = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
const arquivo = join(pasta, `tempo-resposta-${data}.csv`);
writeFileSync(arquivo, linhas.map(l => l.join(';')).join('\n') + '\n');
console.log(`\nCSV salvo em ${arquivo}`);

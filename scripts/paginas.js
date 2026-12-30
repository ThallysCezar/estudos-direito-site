/* Gera uma pasta para cada endereço do site, para que /topico/como-identificar-a-peca/ abra direto e ao recarregar.
   Uso: node scripts/paginas.js <pasta de saída>. O GitHub Actions roda isto a cada publicação. */
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, ".."), saida = path.resolve(process.argv[2] || "_site");
global.window = global;
const html = fs.readFileSync(path.join(raiz, "index.html"), "utf8");
for (const s of html.matchAll(/<script src="(dados\/[^"]+)"/g)) require(path.join(raiz, s[1]));
const slug = x => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const rotas = {
  "materias": "Matérias", "edital": "Programa em lista", "revisoes": "Revisões", "onde-melhorar": "Onde melhorar",
  "caderno": "Itens de prova por assunto", "provas": "Provas da OAB em Penal", "questoes": "Questões rápidas", "discursivas": "Casos inéditos", "simulados": "Simuladões", "simulados/tudo": "Simuladão com tudo", "simulado-por-assunto": "Simuladões",
  "desempenho": "Desempenho", "conquistas": "Conquistas", "cronograma": "Cronograma", "o-que-mais-cai": "O que mais cai",
  "exame": "48º Exame: regras e datas", "metodo": "Método"
};
Object.values(MATERIAS).forEach(m => rotas["materias/" + slug(m.n)] = m.n);
for (const t of TOPICOS) {
  const s = slug(t.t);
  if (rotas["topico/" + s]) throw new Error("Dois tópicos com o mesmo endereço: " + s);
  for (const a of ["", "/cartoes", "/questoes", "/prova"]) rotas["topico/" + s + a] = t.t;
  rotas["licao/" + s] = "Lição: " + t.t;
  rotas["caderno/" + s] = "Itens de prova: " + t.t;
}
SIMULADOES.forEach((_, i) => rotas["simulados/" + (i + 1)] = "Simuladão " + (i + 1));
PROVAS.forEach(p => rotas["prova/" + p.id] = p.nome);
require(path.join(raiz, "dados/teses.js"));
Object.assign(rotas, { "teses": "Teses penais", "teses/mapa": "Mapa das teses", "teses/rapido": "Quiz rápido de teses", "teses/escolha": "Teses: múltipla escolha", "teses/comparar": "Comparar teses parecidas", "teses/passos": "Raciocínio em 5 etapas", "teses/pedido": "Qual é o pedido?", "teses/artigo": "Complete o artigo", "teses/pegadinhas": "Pegadinhas no estilo FGV", "teses/discursiva": "Discursivas de tese" });
TESES_DADOS.GRUPOS.forEach(g => rotas["teses/comparar/" + g.id] = g.t);
TESES_DADOS.CASOS.forEach((c, i) => rotas["teses/discursiva/" + c.id] = "Discursiva de tese, caso " + (i + 1));
Object.keys(TESES_DADOS.TESES).forEach(t => rotas["teses/mapa/" + t] = "Mapa das teses");
DISCURSIVAS.forEach(d => rotas["discursiva/" + d.id] = d.t);

function pagina(prefixo, titulo) {
  return html.replace('data-raiz="./"', () => `data-raiz="${prefixo}"`)
    .replace(/(src|href)="(assets|dados)\//g, `$1="${prefixo}$2/`)
    .replace(/<title>.*?<\/title>/, () => `<title>${titulo} | OAB 2ª fase: Penal</title>`);
}
fs.mkdirSync(saida, { recursive: true });
for (const p of ["assets", "dados"]) fs.cpSync(path.join(raiz, p), path.join(saida, p), { recursive: true });
fs.writeFileSync(path.join(saida, "index.html"), html);
for (const [r, t] of Object.entries(rotas)) {
  const d = path.join(saida, r);
  fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, "index.html"), pagina("../".repeat(r.split("/").length), t));
}
// endereço que não existe: abre o site na página inicial
const base = "/" + (process.env.GITHUB_REPOSITORY || "/").split("/")[1] + "/";
fs.writeFileSync(path.join(saida, "404.html"), pagina(base.replace("//", "/"), "Início"));
console.log(Object.keys(rotas).length + 1 + " páginas em " + saida);

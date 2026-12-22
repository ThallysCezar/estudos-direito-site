/* FATOS DO EXAME. É o arquivo a atualizar quando sair edital, data ou retificação. Datas em AAAA-MM-DD. */
window.EXAME = {
  nome: "48º Exame de Ordem", area: "Direito Penal e Processual Penal", verificadoEm: "2026-12-22",
  prova: "2027-02-28",
  situacao: "A prova está marcada para domingo, 28/02/2027, das 13h às 18h, no horário de Brasília. Os portões fecham às 12h30.",
  repescagem: "Quem passou na 1ª fase do 47º e reprovou na 2ª pôde pedir o reaproveitamento entre 23 e 30/11/2026. A inscrição só vale com a taxa de R$ 175,00 paga até 28/01/2027, às 17h.",
  numeros: [["5h", "de prova, das 13h às 18h"], ["5,00", "pontos na peça"], ["4 × 1,25", "nas questões discursivas"], ["6,00", "para ser aprovado"]],
  regras: [
    ["Peça", "Uma peça profissional, com valor máximo de 5,00. Se for a peça errada, a nota dela é zero (item 4.2.6)."],
    ["Como a peça é identificada", "Pelo nome jurídico e pelo fundamento legal completo, juntos (item 4.2.6.1)."],
    ["Questões", "Quatro situações-problema, com até 1,25 cada. O limite é de 30 linhas por questão."],
    ["Letras A) e B)", "Cada resposta precisa indicar o item a que se refere. Sem a letra, a resposta pode zerar (item 3.5.6)."],
    ["Assinatura", "Escreva só ADVOGADO... Nome, número de OAB ou qualquer sinal inventado pode zerar a peça (item 3.5.8)."],
    ["Dado que o enunciado não deu", "Escreva o nome do dado seguido de reticências ou de XXX, como em Data XXX (item 3.5.9)."],
    ["Caneta", "Azul ou preta. Texto fora do espaço próprio não é corrigido."],
    ["Lei nova", "Norma que entrou em vigor depois da publicação do edital, em 21/09/2026, não é cobrada (item 3.6.14.4)."],
    ["Consulta", "Só legislação, súmulas, enunciados e precedentes, sem comentários nem anotações."],
    ["Saída", "Mínimo de 2 horas em sala. O caderno de rascunho só sai com você a partir das 17h."],
    ["Recurso", "Um para cada questão e um para a peça, com até 5.000 caracteres e indicação da linha do seu texto."]
  ],
  links: [
    ["Edital de abertura do 48º Exame", "https://oab.fgv.br/arq/651/579325_48%20eou.%20edital%20de%20abertura.%2021.09.2026.%20atualizado..pdf"],
    ["Edital complementar do reaproveitamento", "https://s.oab.org.br/arquivos/2026/11/3c15fa78-dabc-4bc1-a37d-ef0c20a4b2e3.pdf"],
    ["Calendário oficial da OAB", "https://examedeordem.oab.org.br/Calendario"],
    ["Página do Exame na FGV", "https://oab.fgv.br/"]
  ]
};
/* AGENDA. cor: do exame a que a data pertence. */
window.AGENDA = [
  ["2027-01-28", "48º Exame", "Último dia para pagar a taxa do reaproveitamento, até 17h", "#ff9f43"],
  ["2027-02-22", "48º Exame", "Divulgação provável dos locais de prova", "#8be9fd"],
  ["2027-02-28", "48º Exame", "Prova da 2ª fase. O padrão de resposta preliminar sai até 22h", "#bd93f9"],
  ["2027-03-24", "48º Exame", "Resultado preliminar da 2ª fase, data provável", "#8be9fd"],
  ["2027-03-25", "48º Exame", "Abre o prazo de recurso, que termina em 27/03 às 23h59", "#ff9f43"],
  ["2027-04-07", "48º Exame", "Resultado final, data provável", "#4ade80"],
  ["2027-01-29", "49º Exame", "Abre a inscrição do 49º, até 05/02", "#8088a5"],
  ["2027-03-30", "49º Exame", "Abre o reaproveitamento da 1ª fase do 48º, até 06/04", "#8088a5"],
  ["2027-07-04", "49º Exame", "Prova da 2ª fase do 49º", "#8088a5"],
  ["2027-10-31", "50º Exame", "Prova da 2ª fase do 50º", "#8088a5"]
];
/* Blocos: chave, nome curto (c), cor fixa, nome (n), resumo (s). */
window.MATERIAS = {
  pec:{c:"Peças", cor:"#9887ef", n:"Peças do 1º grau e ações", s:"Resposta à acusação, memoriais, queixa, liberdade e habeas corpus"},
  rec:{c:"Recursos", cor:"#338ced", n:"Recursos e revisão", s:"Apelação, contrarrazões, RESE, agravo em execução, embargos e revisão criminal"},
  pro:{c:"Processo", cor:"#00a888", n:"Processo Penal", s:"Ação, competência, provas, nulidades, júri, juizado, acordos, prisões e execução"},
  ger:{c:"Parte geral", cor:"#e76624", n:"Teoria do crime", s:"Tipicidade, erro, tentativa, excludentes, culpabilidade e concurso de pessoas"},
  pen:{c:"Pena", cor:"#e24d8b", n:"Pena e punibilidade", s:"Dosimetria, regime, substituição, concurso de crimes, prescrição e efeitos"},
  esp:{c:"Crimes", cor:"#d28e05", n:"Crimes em espécie e leis especiais", s:"Patrimônio, pessoa, Administração, drogas, organização criminosa e Maria da Penha"},
  prv:{c:"A prova", cor:"#2aa5b8", n:"A prova e a escrita", s:"Tempo, identificação da peça, endereçamento, prazo, questões e vade mecum"}
};
window.TOPICOS = [];
/* id, bloco, título, c ("P": programa), prioridade, resumo de uma linha, html, pegadinhas, cartões, questões */
window.T = function(id,m,t,c,p,d,h,pg,f,q){ window.TOPICOS.push({id:id,m:m,t:t,c:c,p:p,d:d,h:h,pg:pg,f:f,q:q}); };
/* ficha de peça: tabela inicial igual em todas */
window.FICHA = function(l){ return '<table class="ficha">'+l.map(function(x){return '<tr><th scope="row">'+x[0]+'</th><td>'+x[1]+'</td></tr>';}).join("")+'</table>'; };
/* esqueleto para copiar à mão */
window.MODELO = function(s){ return '<h4>Esqueleto da peça</h4><p>Copie à mão até sair sem consulta. O que está entre colchetes muda conforme o caso.</p><div class="modelo">'+s.trim().split(/\n\s*\n/).map(function(p){return '<p>'+p.trim().replace(/\n/g,"<br>")+'</p>';}).join("")+'</div>'; };

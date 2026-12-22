/* RECURSOS E REVISÃO */
T("r-apel","rec","Apelação","P",1,
"A peça que mais caiu. Duas folhas: interposição ao juiz e razões ao tribunal.",
FICHA([["Quando cabe","Sentença de condenação ou absolvição, decisão do júri, impronúncia e absolvição sumária"],["Fundamento","Art. 593, I, do CPP. Júri: art. 593, III, com a alínea. Impronúncia e absolvição sumária do júri: art. 416. Juizado: art. 82 da Lei 9.099/1995"],["Prazo","5 dias para interpor e 8 para as razões (arts. 593 e 600). No Juizado, 10 dias com as razões"],["Endereço","Interposição ao juiz da sentença. Razões ao TJ, TRF ou Turma Recursal"],["Cliente","Réu, MP, querelante ou assistente"],["Já caiu","30º, 33º, 35º, 39º, 40º, 41º e 44º Exames"]])+
`<h4>Ordem das teses</h4><ol><li><b>Preliminares</b>: extinção da punibilidade, incompetência, nulidade e prova ilícita.</li><li><b>Absolvição</b>, com o inciso do art. 386.</li><li><b>Desclassificação</b> e afastamento de qualificadora.</li><li><b>Pena</b>: base, agravantes e atenuantes, aumentos e diminuições.</li><li><b>Regime</b>, substituição, sursis, efeitos da condenação e indenização.</li></ol>
<h4>Júri: art. 593, III</h4><table><tr><th>Alínea</th><th>Motivo</th><th>Pedido</th></tr><tr><td>a</td><td>Nulidade posterior à pronúncia</td><td>Anular e refazer</td></tr><tr><td>b</td><td>Sentença contrária à lei ou aos jurados</td><td>O tribunal corrige</td></tr><tr><td>c</td><td>Erro ou injustiça na pena</td><td>O tribunal corrige</td></tr><tr><td>d</td><td>Decisão manifestamente contrária à prova</td><td><b>Novo júri</b>, uma única vez</td></tr></table>
<p>Pela soberania dos vereditos, o tribunal não absolve no lugar dos jurados. A apelação do júri fica presa aos fundamentos da interposição (Súmula 713 do STF).</p>
<h4>Efeitos</h4><ul><li><b>Reforma para pior</b>: se só a defesa recorreu, a pena não pode aumentar (art. 617), nem de forma indireta, depois de anulada a sentença.</li><li><b>Efeito extensivo</b>: o recurso de um corréu aproveita aos outros, se o motivo não for pessoal (art. 580).</li><li>Apelar não depende de recolhimento à prisão (Súmula 347 do STJ).</li></ul>
<h4>Assistente de acusação</h4><p>Pode apelar se o MP não apelou (art. 598). Prazo de 5 dias se já estava habilitado e de 15 se não estava, contado do fim do prazo do MP (Súmula 448 do STF).</p>`+
MODELO(`[FOLHA 1: INTERPOSIÇÃO]
AO JUÍZO DA [número] VARA CRIMINAL DA COMARCA DE [cidade]

Processo nº ...

[NOME], já qualificado, por seu advogado, inconformado com a sentença, vem interpor APELAÇÃO, com fundamento no art. 593, I, do Código de Processo Penal. Requer o recebimento do recurso, com as razões anexas, e a remessa ao Tribunal de Justiça.

Nestes termos, pede deferimento.
Local..., [último dia do prazo].
ADVOGADO..., OAB...

[FOLHA 2: RAZÕES]
RAZÕES DE APELAÇÃO
Apelante: [nome]. Apelado: Ministério Público. Processo nº ...

EGRÉGIO TRIBUNAL DE JUSTIÇA, COLENDA CÂMARA CRIMINAL

I. DOS FATOS
[Acusação, sentença e pena.]

II. DAS PRELIMINARES

III. DO MÉRITO
[Absolvição.]

IV. SUBSIDIARIAMENTE
[Desclassificação, pena, regime e substituição.]

V. DOS PEDIDOS
Diante do exposto, requer o conhecimento e o provimento do recurso para:
a) declarar a nulidade de [ato];
b) absolver o apelante, com base no art. 386, [inciso], do CPP;
c) subsidiariamente, [desclassificar, reduzir a pena, fixar o regime e substituir a pena].

Local..., [último dia do prazo].
ADVOGADO..., OAB...`),
["Esquecer a folha de interposição perde o endereçamento e o fundamento.","Nas alegações da alínea d, o pedido é de novo júri, e não de absolvição.","No Juizado Especial o recurso vai à Turma Recursal, em 10 dias."],
[["Fundamento da apelação contra condenação do juiz singular?","Art. 593, I, do CPP."],["Prazo de interposição e de razões?","5 e 8 dias."],["Veredito manifestamente contrário à prova: qual pedido?","Novo julgamento pelo júri, uma só vez."],["Só a defesa recorreu. A pena pode subir?","Não, art. 617 do CPP."],["Recurso de um corréu aproveita aos demais?","Sim, se o motivo não for pessoal, art. 580."]],
[["Condenado pelo Juizado Especial Criminal, o réu deve apelar em",["10 dias, à Turma Recursal","5 dias, ao Tribunal de Justiça","15 dias, à Turma Recursal","10 dias, ao Tribunal de Justiça"],0,"É a regra do art. 82 da Lei 9.099/1995."],
["A sentença foi anulada em recurso só da defesa. A nova sentença pode aplicar pena maior.",false,"Seria reforma para pior indireta, vedada pelo art. 617 do CPP."],
["Os jurados condenaram contra toda a prova dos autos. O tribunal deve",["mandar o réu a novo júri","absolver o réu","desclassificar o crime","remeter ao juiz singular"],0,"É a consequência do art. 593, § 3º, do CPP."],
["A apelação de um réu reconhece que a arma não existia. O corréu que não recorreu se beneficia.",true,"O motivo é objetivo, e o art. 580 do CPP estende a decisão. Caiu no 37º Exame."]]);

T("r-contra","rec","Contrarrazões de recurso","P",1,
"Você ganhou, a outra parte recorreu. Defenda a sentença e rebata cada ponto.",
FICHA([["Quando cabe","A outra parte recorreu, e você foi intimado para responder"],["Fundamento","Art. 600 do CPP, na apelação. Art. 588 do CPP, no RESE e no agravo em execução"],["Prazo","8 dias na apelação e 2 no RESE. O assistente tem 3 dias, depois do MP (art. 600, § 1º). No Juizado, 10 dias"],["Endereço","Petição de juntada ao juiz. Razões ao tribunal"],["Cliente","Apelado: réu absolvido, réu com pena que o MP quer aumentar, ou assistente de acusação"],["Já caiu","43º e 47º Exames, os dois recentes"]])+
`<h4>Como montar</h4><ol><li><b>Não conhecimento</b>: recurso fora do prazo, sem legitimidade, sem interesse ou com tema que não pode ser discutido.</li><li><b>Preclusão</b>: a nulidade relativa não foi alegada na hora certa (arts. 571 e 572).</li><li><b>Mérito</b>: um tópico para cada argumento do recurso, na mesma ordem.</li><li><b>Subsidiário</b>: se o tribunal der razão ao outro lado, limite a consequência.</li></ol>
<h4>Pedido</h4><p>Não conhecer do recurso ou, se conhecido, <b>negar provimento</b>, com a manutenção da sentença. Contrarrazões não servem para melhorar a sua situação: quem quer mais precisa recorrer.</p>
<h4>O que caiu</h4><table><tr><th>Exame</th><th>Cliente</th><th>Pontos do espelho</th></tr><tr><td>47º</td><td>Rita, absolvida pelo júri</td><td>Apelação do júri limitada aos fundamentos (Súmula 713 do STF), preclusão, sigilo das votações, legítima defesa e, no máximo, novo júri</td></tr><tr><td>43º</td><td>Vítima, como assistente</td><td>Lesão em violência doméstica é ação incondicionada, laudo médico serve de prova, embriaguez voluntária não isenta, sem pena alternativa, com indenização mínima</td></tr></table>
<h4>Falta de contrarrazões</h4><p>É nulo julgar o recurso da acusação sem intimar o réu para constituir advogado e responder. A nomeação de defensor dativo não supre (Súmula 707 do STF). Esse ponto caiu no 43º e no 45º.</p>`+
MODELO(`[FOLHA 1: JUNTADA]
AO JUÍZO DA [número] VARA CRIMINAL DA COMARCA DE [cidade]

Processo nº ...

[NOME], já qualificado, por seu advogado, vem requerer a juntada das CONTRARRAZÕES DE APELAÇÃO, com fundamento no art. 600 do Código de Processo Penal, e a remessa dos autos ao Tribunal de Justiça.

Nestes termos, pede deferimento.
Local..., [último dia do prazo].
ADVOGADO..., OAB...

[FOLHA 2: CONTRARRAZÕES]
CONTRARRAZÕES DE APELAÇÃO
Apelante: [nome]. Apelado: [nome]. Processo nº ...

EGRÉGIO TRIBUNAL DE JUSTIÇA, COLENDA CÂMARA CRIMINAL

I. DOS FATOS
[Sentença e o que o recurso pede.]

II. DO NÃO CONHECIMENTO

III. DO MÉRITO
[Um tópico para cada argumento do apelante.]

IV. DOS PEDIDOS
Diante do exposto, requer:
a) o não conhecimento do recurso quanto a [ponto];
b) no mérito, o desprovimento, com a manutenção da sentença;
c) subsidiariamente, [limite da consequência].

Local..., [último dia do prazo].
ADVOGADO..., OAB...`),
["Leia quem é o seu cliente. No 43º ele era o assistente de acusação, e a peça defendia a condenação.","Não peça absolvição nem redução de pena em contrarrazões. O pedido é o desprovimento.","A peça tem duas partes, como a apelação."],
[["Fundamento das contrarrazões de apelação?","Art. 600 do CPP."],["Prazo do réu?","8 dias."],["Prazo do assistente?","3 dias, art. 600, § 1º."],["O MP recorreu e o réu não foi intimado. Consequência?","Nulidade, Súmula 707 do STF."],["Pedido principal?","Não conhecimento ou desprovimento do recurso."]],
[["O réu absolvido foi intimado do recurso do MP. A peça dele é",["contrarrazões de apelação","apelação","embargos infringentes","memoriais"],0,"Ele é o apelado e responde ao recurso, com base no art. 600 do CPP."],
["Pela Súmula 713 do STF, o efeito devolutivo da apelação contra decisão do júri",["fica preso aos fundamentos da interposição","é sempre amplo","não existe","alcança também a pronúncia"],0,"O tribunal só examina as alíneas indicadas ao interpor."],
["Nomear defensor dativo para responder ao recurso dispensa a intimação do réu.",false,"A Súmula 707 do STF diz que a nomeação não supre a falta de intimação."]]);

T("r-rese","rec","Recurso em sentido estrito","P",1,
"Ataca as decisões da lista do art. 581. A mais importante é a pronúncia.",
FICHA([["Quando cabe","Só nas hipóteses do art. 581 do CPP e de lei especial"],["Fundamento","Art. 581, com o inciso, do CPP"],["Prazo","5 dias para interpor (art. 586) e 2 para as razões (art. 588)"],["Endereço","Interposição ao juiz, com pedido de retratação. Razões ao tribunal"],["Cliente","Réu ou acusação, conforme a decisão"],["Já caiu","31º e 34º Exames, como peça. 33º e 35º, como item"]])+
`<h4>Incisos que importam</h4><table><tr><th>Inciso</th><th>Decisão</th></tr><tr><td>I</td><td>Não recebe a denúncia ou a queixa</td></tr><tr><td>II</td><td>Conclui pela incompetência do juízo</td></tr><tr><td>III</td><td>Julga procedentes as exceções, salvo a de suspeição</td></tr><tr><td>IV</td><td><b>Pronuncia o réu</b></td></tr><tr><td>V</td><td>Decide sobre fiança, indefere preventiva, revoga preventiva, concede liberdade provisória ou relaxa flagrante</td></tr><tr><td>VIII e IX</td><td>Declara ou nega extinta a punibilidade</td></tr><tr><td>X</td><td>Concede ou nega habeas corpus, por juiz de 1º grau</td></tr><tr><td>XIII</td><td>Anula o processo</td></tr><tr><td>XV</td><td>Nega a apelação ou a julga deserta</td></tr><tr><td>XXV</td><td>Recusa homologar o ANPP</td></tr></table>
<p>Os incisos que tratam da execução da pena perderam uso com a LEP: agora cabe agravo em execução. No Juizado Especial, a rejeição da denúncia é atacada por <b>apelação</b> (art. 82 da Lei 9.099/1995).</p>
<h4>Juízo de retratação</h4><p>Peça que o juiz reconsidere (art. 589). Só depois os autos sobem. O pedido vale ponto.</p>
<h4>Teses contra a pronúncia</h4><table><tr><th>Tese</th><th>Base</th><th>Pedido</th></tr><tr><td>Sem prova do crime ou sem indício suficiente de autoria</td><td>Art. 414</td><td>Impronúncia</td></tr><tr><td>Fato inexistente, réu não foi autor, fato atípico, excludente</td><td>Art. 415</td><td>Absolvição sumária</td></tr><tr><td>Não houve dolo de matar</td><td>Art. 419</td><td>Desclassificação</td></tr><tr><td>Qualificadora sem apoio na prova</td><td>Art. 413, § 1º</td><td>Afastar a qualificadora</td></tr><tr><td>Juiz afirmou que o réu é culpado</td><td>Art. 413, § 1º</td><td>Nulidade por excesso de linguagem</td></tr></table>`+
MODELO(`[FOLHA 1: INTERPOSIÇÃO]
AO JUÍZO DA VARA DO TRIBUNAL DO JÚRI DA COMARCA DE [cidade]

Processo nº ...

[NOME], já qualificado, por seu advogado, inconformado com a decisão de pronúncia, vem interpor RECURSO EM SENTIDO ESTRITO, com fundamento no art. 581, IV, do Código de Processo Penal. Requer o recebimento do recurso e a retratação da decisão, nos termos do art. 589 do CPP. Caso Vossa Excelência a mantenha, requer a remessa ao Tribunal de Justiça, com as razões anexas.

Nestes termos, pede deferimento.
Local..., [último dia do prazo].
ADVOGADO..., OAB...

[FOLHA 2: RAZÕES]
RAZÕES DE RECURSO EM SENTIDO ESTRITO
Recorrente: [nome]. Recorrido: Ministério Público. Processo nº ...

EGRÉGIO TRIBUNAL DE JUSTIÇA, COLENDA CÂMARA CRIMINAL

I. DOS FATOS

II. DAS PRELIMINARES

III. DO MÉRITO
[Absolvição sumária. Depois, impronúncia, desclassificação e afastamento de qualificadora.]

IV. DOS PEDIDOS
Diante do exposto, requer o conhecimento e o provimento do recurso para:
a) anular o processo desde [ato];
b) absolver sumariamente o recorrente, conforme o art. 415, [inciso], do CPP;
c) subsidiariamente, impronunciá-lo, desclassificar o crime ou afastar a qualificadora.

Local..., [último dia do prazo].
ADVOGADO..., OAB...`),
["Pronúncia: RESE. Impronúncia: apelação.","Decisão que <b>decreta</b> a preventiva não está no rol. A defesa usa habeas corpus.","A inimputabilidade só gera absolvição sumária no júri se for a única tese (art. 415, parágrafo único)."],
[["Inciso da pronúncia?","Art. 581, IV."],["Prazo para interpor e arrazoar?","5 e 2 dias."],["Artigo da retratação?","Art. 589 do CPP."],["Rejeição da denúncia na vara comum?","RESE, art. 581, I."],["Rejeição da denúncia no Juizado?","Apelação, art. 82 da Lei 9.099/1995."]],
[["O juiz negou seguimento à apelação por achá-la fora do prazo. Cabe",["RESE, art. 581, XV","agravo em execução","nova apelação","embargos infringentes"],0,"O inciso XV trata da decisão que denega a apelação ou a julga deserta."],
["A pronúncia que afirma com certeza a culpa do réu contém excesso de linguagem.",true,"O art. 413, § 1º, limita o juiz à materialidade e aos indícios de autoria."],
["Se faltam indícios suficientes de autoria, o pedido é de",["impronúncia","absolvição sumária","desclassificação","extinção da punibilidade"],0,"É o art. 414 do CPP. A absolvição sumária exige certeza de que o réu não foi autor."],
["Cabe RESE da defesa contra a decisão que decreta a prisão preventiva.",false,"O art. 581, V, não prevê essa hipótese. O caminho é o habeas corpus."]]);

T("r-agr","rec","Agravo em execução","P",1,
"Recurso contra qualquer decisão do juiz da execução, no molde do RESE.",
FICHA([["Quando cabe","Decisão do juiz da execução penal: progressão, livramento, remição, falta grave, unificação, indulto"],["Fundamento","Art. 197 da LEP (Lei 7.210/1984)"],["Prazo","5 dias (Súmula 700 do STF) e 2 para as razões, pelo rito do RESE"],["Endereço","Interposição ao juiz da execução, com pedido de retratação. Razões ao tribunal"],["Cliente","Condenado, em regra"],["Já caiu","38º Exame, como peça. 37º, como item"]])+
`<h4>Não tem efeito suspensivo</h4><p>É o texto do art. 197. A retratação segue o art. 589 do CPP.</p>
<h4>Teses frequentes</h4><table><tr><th>Decisão errada</th><th>Argumento</th></tr><tr><td>Negou progressão pela gravidade do crime</td><td>Bastam o tempo e o mérito. A gravidade já foi usada na pena</td></tr><tr><td>Usou percentual de lei posterior ao fato</td><td>Lei penal mais grave não retroage (art. 5º, XL, da CF)</td></tr><tr><td>Tratou o tráfico privilegiado como hediondo</td><td>Art. 112, § 5º, da LEP</td></tr><tr><td>Perda total dos dias remidos</td><td>O limite é 1/3 (art. 127 da LEP)</td></tr><tr><td>Falta grave zerou o livramento condicional</td><td>Não interrompe esse prazo (Súmula 441 do STJ)</td></tr><tr><td>Falta grave sem procedimento ou defesa</td><td>Exige procedimento com defesa (Súmula 533 do STJ)</td></tr><tr><td>Fechado por falta de vaga no semiaberto</td><td>Súmula Vinculante 56</td></tr><tr><td>Somou penas de crimes continuados</td><td>Unificação pelo art. 71 do CP e art. 66, III, a, da LEP</td></tr></table>`+
MODELO(`[FOLHA 1: INTERPOSIÇÃO]
AO JUÍZO DA VARA DE EXECUÇÕES PENAIS DA COMARCA DE [cidade]

Execução nº ...

[NOME], já qualificado, por seu advogado, inconformado com a decisão que [negou a progressão], vem interpor AGRAVO EM EXECUÇÃO, com fundamento no art. 197 da Lei 7.210/1984. Requer a retratação, nos termos do art. 589 do CPP, aplicado por analogia. Mantida a decisão, requer a remessa ao Tribunal de Justiça, com as razões anexas.

Nestes termos, pede deferimento.
Local..., [último dia do prazo].
ADVOGADO..., OAB...

[FOLHA 2: RAZÕES]
RAZÕES DE AGRAVO EM EXECUÇÃO
Agravante: [nome]. Agravado: Ministério Público. Execução nº ...

EGRÉGIO TRIBUNAL DE JUSTIÇA, COLENDA CÂMARA CRIMINAL

I. DOS FATOS
[Pena, regime, tempo cumprido e decisão.]

II. DO DIREITO
[Requisito objetivo. Requisito subjetivo. Erro da decisão.]

III. DOS PEDIDOS
Diante do exposto, requer o conhecimento e o provimento do recurso para [conceder a progressão ao regime semiaberto], com a expedição de [alvará de soltura ou contramandado de prisão].

Local..., [último dia do prazo].
ADVOGADO..., OAB...`),
["O nome é agravo em execução, e não agravo de execução nem agravo de instrumento.","O prazo é de 5 dias, e não de 15.","Se o processo é novo na execução, primeiro se pede ao juiz por petição simples. O agravo vem depois da negativa."],
[["Fundamento?","Art. 197 da LEP."],["Prazo?","5 dias, Súmula 700 do STF."],["Tem efeito suspensivo?","Não."],["Falta grave interrompe o prazo do livramento?","Não, Súmula 441 do STJ."],["Limite de perda dos dias remidos?","1/3, art. 127 da LEP."]],
[["O juiz da execução indeferiu a unificação das penas. O recurso é",["agravo em execução","apelação","RESE","agravo de instrumento"],0,"Das decisões do juiz da execução cabe agravo, pelo art. 197 da LEP."],
["O agravo em execução suspende a decisão recorrida em qualquer caso.",false,"O art. 197 diz que o recurso não tem efeito suspensivo."],
["O condenado completou o tempo para progredir e ainda não pediu nada. O advogado deve",["fazer petição simples ao juiz da execução","interpor agravo em execução","impetrar revisão criminal","apelar"],0,"Só existe agravo contra uma decisão. Essa foi a resposta de um item do 45º Exame."]]);

T("r-emb","rec","Embargos de declaração e infringentes","P",2,
"Declaração corrige a decisão confusa. Infringentes salvam o réu com voto vencido.",
`<h4>Embargos de declaração</h4><table><tr><th></th><th>Regra</th></tr><tr><td>Motivo</td><td>Ambiguidade, obscuridade, contradição ou omissão</td></tr><tr><td>Contra sentença</td><td>Art. 382 do CPP, em 2 dias</td></tr><tr><td>Contra acórdão</td><td>Arts. 619 e 620 do CPP, em 2 dias</td></tr><tr><td>No Juizado Especial</td><td>Art. 83 da Lei 9.099/1995, em 5 dias</td></tr><tr><td>Efeito</td><td>Interrompem o prazo dos outros recursos</td></tr></table>
<p>Caíram como item no 38º e no 46º Exames. O sinal é a sentença que diz uma coisa na fundamentação e outra no dispositivo, ou que esquece de responder um pedido.</p>
<h4>Embargos infringentes e de nulidade</h4><table><tr><th></th><th>Regra</th></tr><tr><td>Fundamento</td><td>Art. 609, parágrafo único, do CPP</td></tr><tr><td>Cabimento</td><td>Acórdão <b>não unânime</b>, em apelação, RESE ou agravo em execução, <b>desfavorável ao réu</b></td></tr><tr><td>Prazo</td><td>10 dias</td></tr><tr><td>Quem usa</td><td>Só a defesa</td></tr><tr><td>Limite</td><td>A matéria do voto vencido</td></tr></table>
<p><b>Infringentes</b> discutem o mérito. <b>De nulidade</b> discutem vício do processo. Caíram no 42º, quando a acusação os usou de forma errada, e no 47º.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>A Câmara manteve a condenação por 2 votos a 1. O voto vencido absolvia. Recurso privativo da defesa: <b>embargos infringentes</b>, em 10 dias, para fazer valer o voto vencido.</p></section>`,
["O MP não pode opor embargos infringentes contra o réu.","Não cabem infringentes contra acórdão de habeas corpus ou de revisão criminal.","O prazo de 2 dias dos embargos de declaração do CPP é menor que o do processo civil."],
[["Prazo dos embargos de declaração no CPP?","2 dias."],["Prazo dos infringentes?","10 dias."],["Quem pode opor infringentes?","Só a defesa."],["Fundamento dos infringentes?","Art. 609, parágrafo único, do CPP."]],
[["A apelação da defesa foi negada por maioria. O recurso exclusivo da defesa é",["embargos infringentes","RESE","agravo em execução","carta testemunhável"],0,"O art. 609, parágrafo único, exige decisão não unânime e desfavorável ao réu."],
["O MP pode opor embargos infringentes contra acórdão absolutório por maioria.",false,"O recurso é privativo da defesa. Caiu no 42º Exame."],
["Na sentença, o juiz reconhece a atenuante e, no cálculo, esquece dela. A medida mais direta é",["embargos de declaração, em 2 dias","revisão criminal","habeas corpus preventivo","mandado de segurança"],0,"Há contradição ou omissão, sanável pelo art. 382 do CPP."]]);

T("r-sup","rec","Recurso ordinário, especial, extraordinário e carta","P",3,
"Tribunal negou habeas corpus: recurso ordinário. Violou lei: especial. Violou a Constituição: extraordinário.",
`<table><tr><th>Recurso</th><th>Quando</th><th>Base</th><th>Prazo</th></tr><tr><td>Ordinário ao STJ</td><td>TJ ou TRF <b>negou</b> habeas corpus</td><td>Art. 105, II, a, da CF e art. 30 da Lei 8.038/1990</td><td>5 dias</td></tr><tr><td>Ordinário ao STF</td><td>Tribunal superior negou habeas corpus em única instância; crime político</td><td>Art. 102, II, da CF</td><td>5 dias</td></tr><tr><td>Especial ao STJ</td><td>Acórdão contraria lei federal ou diverge de outro tribunal</td><td>Art. 105, III, da CF</td><td>15 dias</td></tr><tr><td>Extraordinário ao STF</td><td>Acórdão contraria a Constituição</td><td>Art. 102, III, da CF</td><td>15 dias</td></tr><tr><td>Carta testemunhável</td><td>Negado ou parado o RESE ou o agravo em execução</td><td>Arts. 639 e 640 do CPP</td><td>48 horas</td></tr></table>
<h4>Requisitos dos recursos aos tribunais superiores</h4><ul><li><b>Prequestionamento</b>: o acórdão precisa ter tratado do tema.</li><li>Sem reexame de prova (Súmula 7 do STJ e Súmula 279 do STF).</li><li>Repercussão geral, só no extraordinário (art. 102, § 3º, da CF).</li><li>Esgotar os recursos comuns, inclusive os infringentes (Súmula 207 do STJ).</li></ul>
<h4>Detalhes que caem</h4><ul><li>O recurso ordinário só serve contra decisão que <b>nega</b> a ordem. O MP não o usa contra a concessão. Caiu no 41º Exame.</li><li>Contra decisão de Turma Recursal cabe extraordinário (Súmula 640 do STF), mas não especial (Súmula 203 do STJ).</li></ul>`,
["Habeas corpus negado pelo juiz de 1º grau é RESE, e não recurso ordinário.","Recurso especial não cabe contra Turma Recursal.","A carta testemunhável é dirigida ao escrivão, em 48 horas."],
[["TJ nega habeas corpus: qual recurso?","Ordinário ao STJ, em 5 dias."],["Turma Recursal viola a Constituição?","Recurso extraordinário, Súmula 640 do STF."],["O juiz não dá andamento ao RESE?","Carta testemunhável, art. 639 do CPP."]],
[["O MP pode interpor recurso ordinário contra acórdão que concedeu habeas corpus.",false,"O recurso só existe contra a decisão denegatória."],
["O acórdão aplicou regime fechado contra o art. 33 do Código Penal. O recurso é",["especial, ao STJ","extraordinário, ao STF","ordinário, ao STJ","agravo em execução"],0,"A violação é de lei federal, art. 105, III, a, da CF."],
["Reexaminar a prova é permitido em recurso especial.",false,"A Súmula 7 do STJ veda o simples reexame de prova."]]);

T("r-rev","rec","Revisão criminal","P",2,
"Ação contra condenação definitiva. Só a favor do réu e sem prazo.",
FICHA([["Quando cabe","Condenação transitada em julgado, ou absolvição imprópria com medida de segurança"],["Fundamento","Art. 621, com o inciso, do CPP"],["Prazo","Nenhum. Cabe antes ou depois de cumprida a pena (art. 622)"],["Endereço","Tribunal que julgou por último ou tribunal a que o juiz está ligado (art. 624)"],["Cliente","O condenado ou, se morto, cônjuge, ascendente, descendente ou irmão (art. 623)"],["Já caiu","Como item, no 41º Exame"]])+
`<h4>Hipóteses do art. 621</h4><table><tr><th>Inciso</th><th>Motivo</th></tr><tr><td>I</td><td>Sentença contrária ao texto da lei penal ou à evidência dos autos</td></tr><tr><td>II</td><td>Sentença baseada em depoimento, exame ou documento comprovadamente falso</td></tr><tr><td>III</td><td>Descoberta de prova nova de inocência ou de circunstância que diminua a pena</td></tr></table>
<h4>Pedidos (art. 626)</h4><p>Absolver, alterar a classificação do crime, modificar a pena ou anular o processo. Peça também a <b>indenização</b> pelo erro judiciário (art. 630) e a soltura, se for o caso.</p>
<h4>Regras</h4><ul><li>A pena não pode ser agravada (art. 626, parágrafo único).</li><li>Repetir o pedido exige <b>novas provas</b> (art. 622, parágrafo único).</li><li>Não é preciso se recolher à prisão (Súmula 393 do STF).</li><li>A prova nova pode ser colhida antes, em <b>justificação criminal</b>.</li><li>Lei nova mais favorável, depois do trânsito, se pede ao juiz da execução (Súmula 611 do STF), e não por revisão.</li></ul>`+
MODELO(`EXCELENTÍSSIMO SENHOR DESEMBARGADOR PRESIDENTE DO TRIBUNAL DE JUSTIÇA DO ESTADO DE [Estado]

[NOME], [qualificação], por seu advogado, vem propor REVISÃO CRIMINAL, com fundamento no art. 621, [inciso], do Código de Processo Penal, contra a condenação proferida no processo nº ..., com trânsito em julgado em [data], conforme certidão anexa.

I. DOS FATOS

II. DO CABIMENTO
[Trânsito em julgado e inciso.]

III. DO DIREITO

IV. DOS PEDIDOS
Diante do exposto, requer:
a) a procedência do pedido, para [absolver o requerente], conforme o art. 626 do CPP;
b) a expedição do alvará de soltura;
c) o reconhecimento do direito à indenização, nos termos do art. 630 do CPP.

Nestes termos, pede deferimento.
Local..., data...
ADVOGADO..., OAB...`),
["Não existe revisão a favor da sociedade.","A morte do condenado não impede a revisão. A família pode pedir.","Absolvição simples não admite revisão criminal."],
[["Prazo da revisão?","Não tem."],["Quem pede se o condenado morreu?","Cônjuge, ascendente, descendente ou irmão."],["Lei nova mais benéfica após o trânsito?","Petição ao juiz da execução, Súmula 611 do STF."],["Cabe repetir a revisão?","Só com novas provas."]],
[["Depois da morte do condenado, a filha encontra vídeo que prova a inocência dele. Ela pode",["propor revisão criminal","interpor apelação","interpor agravo em execução","nada fazer, porque a punibilidade se extinguiu"],0,"Os arts. 621, III, e 623 do CPP autorizam. Caiu no 41º Exame."],
["Na revisão criminal, o tribunal pode aumentar a pena se achar a condenação branda.",false,"O art. 626, parágrafo único, proíbe agravar a pena."],
["O condenado já cumpriu toda a pena. Ainda assim cabe revisão criminal.",true,"O art. 622 do CPP permite a revisão antes ou depois da extinção da pena."]]);

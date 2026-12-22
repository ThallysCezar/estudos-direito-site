/* PEÇAS DO 1º GRAU E AÇÕES */
T("c-resp","pec","Resposta à acusação","P",1,
"Primeira defesa do réu citado: preliminares, absolvição sumária, provas e testemunhas.",
FICHA([["Quando cabe","Denúncia ou queixa recebida e réu citado"],["Fundamento","Arts. 396 e 396-A do CPP. No júri, art. 406"],["Prazo","10 dias, da citação"],["Endereço","Juízo que recebeu a denúncia"],["Cliente","Réu"],["Já caiu","36º, 42º e 46º Exames"]])+
`<h4>Ordem das teses</h4><ol><li><b>Preliminares</b>: incompetência, inépcia, falta de justa causa, falta de representação, nulidade da citação, prova ilícita, direito ao ANPP.</li><li><b>Mérito</b>: absolvição sumária do art. 397.</li><li><b>Provas</b>: perícias, documentos e rol de testemunhas.</li></ol>
<h4>Rejeição da denúncia (art. 395)</h4><table><tr><th>Inciso</th><th>Motivo</th><th>Sinal no enunciado</th></tr><tr><td>I</td><td>Inépcia</td><td>A denúncia não descreve o fato nem a conduta de cada réu (art. 41)</td></tr><tr><td>II</td><td>Falta de pressuposto ou condição da ação</td><td>Falta a representação; o MP não é parte legítima</td></tr><tr><td>III</td><td>Falta de justa causa</td><td>Não há prova mínima, ou a única prova é ilícita</td></tr></table>
<h4>Absolvição sumária (art. 397)</h4><table><tr><th>Inciso</th><th>Causa</th></tr><tr><td>I</td><td>Excludente de ilicitude manifesta</td></tr><tr><td>II</td><td>Excludente de culpabilidade manifesta, <b>salvo inimputabilidade</b></td></tr><tr><td>III</td><td>O fato narrado evidentemente não é crime</td></tr><tr><td>IV</td><td>Extinta a punibilidade</td></tr></table>
<h4>Pedidos</h4><ul><li>Reconhecer a nulidade e desentranhar a prova ilícita.</li><li>Rejeitar a denúncia, com o inciso certo do art. 395.</li><li>Absolver sumariamente, com o inciso certo do art. 397.</li><li>Subsidiariamente, produzir provas e intimar as testemunhas do rol.</li></ul>`+
MODELO(`AO JUÍZO DA [número] VARA CRIMINAL DA COMARCA DE [cidade]

Processo nº ...

[NOME], já qualificado nos autos, por seu advogado, com procuração anexa, vem apresentar RESPOSTA À ACUSAÇÃO, com fundamento nos arts. 396 e 396-A do Código de Processo Penal, pelos motivos a seguir.

I. DOS FATOS
[Resumo em até cinco linhas: a acusação, o recebimento da denúncia e a citação.]

II. DAS PRELIMINARES
[Uma por parágrafo: vício, fato do caso, artigo e consequência.]

III. DO MÉRITO
[Causa de absolvição sumária e artigo.]

IV. DOS PEDIDOS
Diante do exposto, requer:
a) a rejeição da denúncia, nos termos do art. 395, [inciso], do CPP;
b) a absolvição sumária, nos termos do art. 397, [inciso], do CPP;
c) subsidiariamente, a produção de todas as provas admitidas, com a intimação das testemunhas abaixo.

Rol de testemunhas: 1. [nome e endereço]

Nestes termos, pede deferimento.
Local..., [último dia do prazo].
ADVOGADO..., OAB...`),
["Aqui se pede absolvição <b>sumária</b> (art. 397), e não a do art. 386.","A inimputabilidade não gera absolvição sumária no rito comum, porque pode exigir medida de segurança.","Sem rol de testemunhas na resposta, a oportunidade de arrolar se perde. O limite é de 8 no rito ordinário e 5 no sumário."],
[["Prazo e termo inicial?","10 dias, contados da citação."],["Quatro causas de absolvição sumária?","Excludente de ilicitude, excludente de culpabilidade salvo inimputabilidade, fato atípico e punibilidade extinta."],["Três causas de rejeição da denúncia?","Inépcia, falta de pressuposto ou condição e falta de justa causa."],["Número de testemunhas no rito ordinário?","8, art. 401 do CPP."]],
[["Na resposta à acusação, o pedido adequado para fato evidentemente atípico é a absolvição sumária do art. 397, III.",true,"O art. 397, III, trata do fato narrado que evidentemente não constitui crime."],
["O réu é inimputável por doença mental comprovada. Na resposta à acusação do rito comum, essa tese",["não autoriza absolvição sumária","autoriza absolvição sumária pelo art. 397, II","gera rejeição pelo art. 395, I","extingue a punibilidade"],0,"O art. 397, II, exclui a inimputabilidade."],
["A denúncia diz apenas que o réu participou do crime, sem narrar conduta. O fundamento da rejeição é",["inépcia, art. 395, I","falta de justa causa, art. 395, III","prescrição, art. 397, IV","incompetência, art. 564, I"],0,"Falta a exposição do fato com suas circunstâncias, exigida pelo art. 41 do CPP."],
["Se a única prova é ilícita, a defesa pode pedir a rejeição da denúncia por falta de justa causa.",true,"Retirada a prova ilícita, não sobra lastro mínimo. Foi a tese do 42º Exame."]]);

T("c-memo","pec","Memoriais (alegações finais)","P",1,
"Última fala antes da sentença: nulidade, absolvição e, por cautela, pena menor.",
FICHA([["Quando cabe","Instrução encerrada, com debates substituídos por peça escrita"],["Fundamento","Art. 403, § 3º, ou art. 404, parágrafo único, do CPP. No júri, por analogia, contra a pronúncia"],["Prazo","5 dias"],["Endereço","Juízo da causa"],["Cliente","Réu, em regra. O MP e o querelante também apresentam"],["Já caiu","32º, 37º e 45º Exames"]])+
`<h4>Ordem das teses</h4><ol><li><b>Preliminares</b>: nulidades, prova ilícita e extinção da punibilidade.</li><li><b>Mérito principal</b>: absolvição, com o inciso do art. 386.</li><li><b>Subsidiário 1</b>: desclassificação e afastamento de qualificadora ou de aumento.</li><li><b>Subsidiário 2</b>: pena, na ordem das três fases.</li><li><b>Subsidiário 3</b>: regime, substituição, sursis e direito de recorrer solto.</li></ol>
<h4>Absolvição (art. 386)</h4><table><tr><th>Inciso</th><th>Motivo</th></tr><tr><td>I</td><td>Provada a inexistência do fato</td></tr><tr><td>II</td><td>Sem prova da existência do fato</td></tr><tr><td>III</td><td>O fato não é crime</td></tr><tr><td>IV</td><td>Provado que o réu não concorreu para o crime</td></tr><tr><td>V</td><td>Sem prova de que o réu concorreu</td></tr><tr><td>VI</td><td>Excludente de ilicitude ou de culpabilidade, ou dúvida fundada sobre ela</td></tr><tr><td>VII</td><td>Prova insuficiente para condenar</td></tr></table>
<h4>A lista de pena para nunca esquecer</h4><ul><li>Pena-base no mínimo (art. 59). Inquérito e ação em curso não contam (Súmula 444 do STJ).</li><li>Atenuantes: menor de 21 na data do fato ou maior de 70 na sentença (art. 65, I) e confissão (art. 65, III, d).</li><li>Causas de diminuição: tentativa (art. 14), arrependimento posterior (art. 16), participação menor (art. 29, § 1º).</li><li>Regime (art. 33, § 2º) e detração (art. 387, § 2º, do CPP).</li><li>Substituição (art. 44) ou sursis (art. 77).</li></ul>`+
MODELO(`AO JUÍZO DA [número] VARA CRIMINAL DA COMARCA DE [cidade]

Processo nº ...

[NOME], já qualificado, por seu advogado, vem apresentar ALEGAÇÕES FINAIS POR MEMORIAIS, com fundamento no art. 403, § 3º, do Código de Processo Penal.

I. DOS FATOS
[Acusação, provas colhidas e pedido do Ministério Público.]

II. DAS PRELIMINARES
[Nulidades, com artigo e prejuízo.]

III. DO MÉRITO
[Tese de absolvição, com o inciso do art. 386.]

IV. SUBSIDIARIAMENTE
[Desclassificação. Depois, pena-base, atenuantes, causas de diminuição, regime e substituição.]

V. DOS PEDIDOS
Diante do exposto, requer:
a) o reconhecimento da nulidade de [ato];
b) a absolvição do réu, com base no art. 386, [inciso], do CPP;
c) subsidiariamente, a desclassificação para [crime];
d) em caso de condenação, a pena no mínimo legal, com [atenuantes e diminuições], o regime [aberto] e a substituição por penas restritivas de direitos;
e) o direito de recorrer em liberdade.

Nestes termos, pede deferimento.
Local..., [último dia do prazo].
ADVOGADO..., OAB...`),
["Nos memoriais a absolvição é a do art. 386, e não a sumária do art. 397.","No júri, a defesa pede impronúncia, absolvição sumária do art. 415 ou desclassificação.","A confissão atenua mesmo quando a tese principal é a absolvição. Peça de forma subsidiária."],
[["Fundamento dos memoriais?","Art. 403, § 3º, ou art. 404, parágrafo único, do CPP."],["Inciso da atipicidade no art. 386?","Inciso III."],["Inciso da falta de provas?","Inciso VII."],["Inciso da legítima defesa?","Inciso VI."],["Pedidos da defesa ao fim da 1ª fase do júri?","Impronúncia, absolvição sumária ou desclassificação."]],
[["A súmula do STJ que impede usar inquérito em andamento para aumentar a pena-base é a",["444","231","443","493"],0,"A Súmula 444 veda inquéritos policiais e ações penais em curso como fundamento da pena-base."],
["Se há dúvida fundada sobre a legítima defesa, o juiz deve absolver.",true,"O art. 386, VI, do CPP alcança a fundada dúvida sobre a excludente."],
["A defesa sustenta absolvição por atipicidade. Pode também pedir a atenuante da confissão?",["sim, em caráter subsidiário","não, porque os pedidos se excluem","só no recurso","só se o MP concordar"],0,"Os pedidos subsidiários valem para o caso de condenação."],
["Nos memoriais da primeira fase do júri, o pedido de absolvição se apoia no art. 386.",false,"Nessa fase a absolvição sumária é a do art. 415 do CPP."]]);

T("c-queixa","pec","Queixa-crime","P",2,
"Petição inicial da ação penal privada, em seis meses e com procuração especial.",
FICHA([["Quando cabe","Crime de ação penal privada, ou privada subsidiária se o MP perder o prazo"],["Fundamento","Arts. 30, 41 e 44 do CPP e art. 100, § 2º, do CP. Na subsidiária, art. 29 do CPP e art. 5º, LIX, da CF"],["Prazo","6 meses do dia em que se soube quem é o autor (art. 38 do CPP). É decadencial"],["Endereço","Juizado Especial Criminal, se a pena máxima não passar de 2 anos. Senão, vara criminal"],["Cliente","Ofendido, chamado querelante"]])+
`<h4>O que não pode faltar</h4><ul><li>Qualificação do querelante e do querelado.</li><li>Fato criminoso com <b>todas</b> as circunstâncias: quando, onde, como e contra quem (art. 41).</li><li>Classificação do crime, com causas de aumento. Nos crimes contra a honra, veja o art. 141 do CP.</li><li>Menção à <b>procuração com poderes especiais</b> (art. 44).</li><li>Rol de testemunhas.</li><li>Pedido de fixação do valor mínimo de reparação (art. 387, IV).</li></ul>
<h4>Princípios da ação privada</h4><table><tr><th>Princípio</th><th>Efeito</th></tr><tr><td>Oportunidade</td><td>O ofendido escolhe se processa</td></tr><tr><td>Disponibilidade</td><td>Pode desistir: perdão ou perempção</td></tr><tr><td>Indivisibilidade</td><td>Processa todos os autores ou nenhum. A renúncia a um aproveita a todos (arts. 48 e 49)</td></tr></table>
<h4>Prazo de decadência</h4><p>É prazo penal: <b>inclui</b> o dia do começo (art. 10 do CP). Não se prorroga nem se interrompe. Quem soube da autoria em 10 de março tem até 9 de setembro.</p>`+
MODELO(`AO JUIZADO ESPECIAL CRIMINAL DA COMARCA DE [cidade]

[NOME DO QUERELANTE], [qualificação], por seu advogado, com procuração com poderes especiais anexa, nos termos do art. 44 do CPP, vem oferecer QUEIXA-CRIME contra [NOME DO QUERELADO], [qualificação], com fundamento nos arts. 30 e 41 do CPP e no art. 100, § 2º, do Código Penal.

I. DOS FATOS
[Data, hora, local, conduta e palavras usadas.]

II. DO DIREITO
[Enquadramento de cada crime, com causas de aumento e concurso de crimes.]

III. DOS PEDIDOS
Diante do exposto, requer:
a) a designação de audiência preliminar, se for o caso;
b) o recebimento da queixa e a citação do querelado;
c) a oitiva das testemunhas do rol;
d) a condenação do querelado nas penas do art. [..] do Código Penal;
e) a fixação de valor mínimo para reparação dos danos, conforme o art. 387, IV, do CPP.

Rol de testemunhas: 1. [nome e endereço]

Nestes termos, pede deferimento.
Local..., data...
ADVOGADO..., OAB...`),
["A decadência conta o dia em que se soube da autoria. O prazo processual exclui o primeiro dia.","Sem poderes especiais e menção ao fato na procuração, a queixa tem defeito.","A concessão do perdão depende de aceitação. A renúncia, não."],
[["Prazo da queixa?","6 meses do conhecimento da autoria."],["Que procuração se exige?","Com poderes especiais, art. 44 do CPP."],["Renúncia a um dos autores?","Aproveita a todos, art. 49 do CPP."],["Falta de pedido de condenação nas alegações finais do querelante?","Perempção, art. 60, III, do CPP."]],
[["O ofendido soube da autoria da injúria em 15 de abril. O último dia para a queixa é",["14 de outubro","15 de outubro","16 de outubro","15 de setembro"],0,"O prazo é penal: inclui o dia do começo, pelo art. 10 do CP."],
["Na ação privada subsidiária, a inércia do querelante causa perempção.",false,"O MP retoma a ação como parte principal, pelo art. 29 do CPP."],
["Três pessoas ofenderam Ana, e ela oferece queixa só contra duas, por ser amiga da terceira. A consequência é",["extinção da punibilidade para todos","continuação só contra as duas","aditamento obrigatório pelo querelado","conversão em ação pública"],0,"A renúncia tácita quanto a uma se estende a todas, pela indivisibilidade."]]);

T("c-lib","pec","Relaxamento, liberdade provisória e revogação","P",1,
"Prisão ilegal se relaxa. Prisão legal e desnecessária se substitui ou se revoga.",
`<table><tr><th></th><th>Relaxamento</th><th>Liberdade provisória</th><th>Revogação da preventiva</th></tr><tr><td>Prisão</td><td>Ilegal</td><td>Flagrante legal</td><td>Preventiva decretada</td></tr><tr><td>Argumento</td><td>Vício do flagrante ou excesso de prazo</td><td>Faltam os requisitos do art. 312</td><td>O motivo acabou</td></tr><tr><td>Base</td><td>Art. 5º, LXV, da CF e art. 310, I, do CPP</td><td>Art. 5º, LXVI, da CF e arts. 310, III, e 321 do CPP</td><td>Art. 316 do CPP</td></tr><tr><td>Pedido</td><td>Relaxar e expedir <b>alvará de soltura</b></td><td>Conceder, com ou sem cautelar, e alvará de soltura</td><td>Revogar e alvará de soltura, ou contramandado se ainda não preso</td></tr></table>
<h4>Quando o flagrante é ilegal</h4><ul><li>Não havia nenhuma situação do art. 302.</li><li>Flagrante <b>preparado</b>: a polícia induz e torna impossível a consumação (Súmula 145 do STF).</li><li>Flagrante <b>forjado</b>: a prova foi plantada.</li><li>Crime que depende de representação, sem a vontade do ofendido.</li><li>Falta de comunicação ao juiz, de nota de culpa em 24 horas ou de defensor (art. 306).</li><li>Entrada em casa sem mandado e sem fundada razão.</li></ul>
<h4>Requisitos da preventiva</h4><ol><li><b>Cabimento</b> (art. 313): crime doloso com pena máxima <b>acima de 4 anos</b>, reincidente em crime doloso ou garantia de medida protetiva, entre outros.</li><li><b>Prova do crime e indício de autoria</b> (art. 312).</li><li><b>Perigo atual</b>: ordem pública ou econômica, instrução ou aplicação da lei penal.</li><li><b>Insuficiência das cautelares</b> do art. 319 (art. 282, § 6º).</li><li><b>Pedido</b>: o juiz não decreta de ofício (art. 311).</li></ol>
<p>Desde a Lei 15.272/2025, o art. 312, § 4º, diz com todas as letras que a <b>gravidade abstrata</b> do crime não sustenta a preventiva. O § 3º lista os sinais concretos de periculosidade.</p>
<h4>Prisão temporária</h4><p>Lei 7.960/1989. Só no inquérito, por 5 dias prorrogáveis por mais 5. Nos hediondos, 30 e mais 30. Contra ela, peça a revogação ou impetre habeas corpus.</p>`+
MODELO(`AO JUÍZO DA [número] VARA CRIMINAL DA COMARCA DE [cidade]

Autos nº ...

[NOME], [qualificação], atualmente preso em [local], por seu advogado, vem requerer o RELAXAMENTO DA PRISÃO EM FLAGRANTE, com fundamento no art. 5º, LXV, da Constituição Federal e no art. 310, I, do Código de Processo Penal.

I. DOS FATOS
[Como, quando e por que foi preso.]

II. DO DIREITO
[Vício do flagrante, com artigo e consequência.]
[Se for o caso, subsidiariamente: ausência dos requisitos do art. 312 e suficiência das cautelares do art. 319.]

III. DOS PEDIDOS
Diante do exposto, requer, ouvido o Ministério Público:
a) o relaxamento da prisão em flagrante;
b) subsidiariamente, a liberdade provisória, com ou sem as medidas do art. 319 do CPP;
c) a expedição do alvará de soltura.

Nestes termos, pede deferimento.
Local..., data...
ADVOGADO..., OAB...`),
["Falta do alvará de soltura no pedido custa ponto.","Crime culposo não admite preventiva pelo art. 313, I.","A preventiva deve ser revista a cada 90 dias (art. 316, parágrafo único), mas o atraso não solta de forma automática, segundo o STF."],
[["Flagrante forjado: qual pedido?","Relaxamento."],["Pena máxima que autoriza preventiva pelo art. 313, I?","Acima de 4 anos, em crime doloso."],["Pode o juiz decretar a preventiva de ofício?","Não, art. 311 do CPP."],["Prazo da nota de culpa?","24 horas, art. 306, § 2º."]],
[["O juiz converteu o flagrante em preventiva dizendo só que tráfico é crime grave. A defesa deve sustentar",["que a gravidade abstrata não fundamenta a preventiva","que tráfico não admite preventiva","que falta representação da vítima","que a pena máxima é inferior a 4 anos"],0,"O art. 312, § 4º, do CPP exige demonstração concreta do perigo."],
["Policial se passa por comprador e provoca a venda de um objeto que o suspeito nem tinha. Pela Súmula 145 do STF,",["não há crime","o flagrante é válido","há crime tentado","o crime é consumado"],0,"A preparação do flagrante pela polícia tornou impossível a consumação."],
["Para réu solto com mandado de preventiva em aberto, o pedido é de alvará de soltura.",false,"Alvará solta quem está preso. Para quem está solto, pede-se o contramandado de prisão."]]);

T("c-hc","pec","Habeas corpus","P",2,
"Protege a liberdade de ir e vir contra ilegalidade, com prova já pronta.",
FICHA([["Quando cabe","Alguém sofre ou está ameaçado de sofrer violência ou coação ilegal na liberdade de locomoção"],["Fundamento","Art. 5º, LXVIII, da CF e arts. 647 e 648 do CPP, com o inciso"],["Prazo","Não há"],["Endereço","Autoridade acima da coatora"],["Partes","Impetrante, paciente e autoridade coatora"],["Já caiu","Como item de questão, no 40º Exame"]])+
`<h4>Causas do art. 648</h4><table><tr><th>Inciso</th><th>Coação ilegal quando</th></tr><tr><td>I</td><td>Não houver justa causa</td></tr><tr><td>II</td><td>Alguém estiver preso por mais tempo que a lei permite</td></tr><tr><td>III</td><td>Quem ordenou não tinha competência</td></tr><tr><td>IV</td><td>Cessou o motivo da coação</td></tr><tr><td>V</td><td>Não se admitiu fiança em caso que a lei autoriza</td></tr><tr><td>VI</td><td>O processo for manifestamente nulo</td></tr><tr><td>VII</td><td>Extinta a punibilidade</td></tr></table>
<h4>Quem julga</h4><table><tr><th>Coator</th><th>Competente</th></tr><tr><td>Delegado</td><td>Juiz de 1º grau</td></tr><tr><td>Juiz de direito</td><td>Tribunal de Justiça</td></tr><tr><td>Juiz federal</td><td>Tribunal Regional Federal</td></tr><tr><td>Turma Recursal</td><td>Tribunal de Justiça ou TRF</td></tr><tr><td>TJ ou TRF</td><td>Superior Tribunal de Justiça</td></tr><tr><td>Tribunal superior</td><td>Supremo Tribunal Federal</td></tr></table>
<h4>Quando não cabe</h4><ul><li>Pena só de multa (Súmula 693 do STF).</li><li>Pena já extinta (Súmula 695 do STF).</li><li>Discussão que dependa de produzir prova.</li></ul>
<h4>Trancamento da ação penal</h4><p>É medida excepcional: atipicidade evidente, punibilidade extinta ou falta total de justa causa. Exemplo cobrado: crime tributário sem lançamento definitivo (Súmula Vinculante 24).</p>`+
MODELO(`EXCELENTÍSSIMO SENHOR DESEMBARGADOR PRESIDENTE DO TRIBUNAL DE JUSTIÇA DO ESTADO DE [Estado]

[ADVOGADO...], inscrito na OAB..., vem impetrar HABEAS CORPUS, com pedido liminar, com fundamento no art. 5º, LXVIII, da Constituição Federal e nos arts. 647 e 648, [inciso], do CPP, em favor de [NOME DO PACIENTE], [qualificação], contra ato do Juízo da [número] Vara Criminal da Comarca de [cidade].

I. DOS FATOS

II. DO DIREITO
[Ilegalidade e artigo.]

III. DA LIMINAR
[Fumaça do bom direito e perigo da demora.]

IV. DOS PEDIDOS
Diante do exposto, requer:
a) a concessão da liminar;
b) a requisição de informações à autoridade coatora e a oitiva do Ministério Público;
c) a concessão da ordem para [revogar a prisão ou trancar a ação penal], com a expedição de alvará de soltura.

Nestes termos, pede deferimento.
Local..., data...
ADVOGADO..., OAB...`),
["O enunciado que pede peça \"diversa de habeas corpus\" ou \"privativa de advogado\" afasta o habeas corpus.","Habeas corpus não protege só quem está preso. O preventivo pede salvo-conduto.","Paciente é a pessoa protegida. Impetrante é quem assina."],
[["Coator é juiz de direito. Quem julga?","O Tribunal de Justiça."],["Cabe habeas corpus contra pena de multa?","Não, Súmula 693 do STF."],["Pedido do habeas corpus preventivo?","Salvo-conduto."],["O tribunal negou o habeas corpus. Qual recurso?","Recurso ordinário constitucional."]],
[["Cabe habeas corpus para trancar ação penal por crime material contra a ordem tributária sem lançamento definitivo.",true,"Pela Súmula Vinculante 24, o crime não se tipifica antes do lançamento definitivo."],
["O ato ilegal é de Turma Recursal estadual. O habeas corpus vai para",["o Tribunal de Justiça","o STF","o STJ","outra Turma Recursal"],0,"É o entendimento atual do STF, que superou a Súmula 690."],
["Extinta a pena privativa de liberdade, ainda cabe habeas corpus.",false,"A Súmula 695 do STF afasta o cabimento."]]);

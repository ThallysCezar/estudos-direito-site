/* PROVAS REAIS DE PENAL, 37º A 47º. Resumos nossos do padrão da FGV.
   Pontos conferidos na tabela do padrão. O pedido foi somado à tese dele. "Peça certa" junta endereçamento, prazo, fechamento e pedidos gerais.
   P(...): exame, ano, peça, assunto da peça, enunciado, padrão, itens.
   item: [número, tópico, pontos, o que pedia, resposta do padrão, aviso opcional] */
window.PROVAS=[];
var P=function(ex,ed,nome,topico,prazo,pdf,fonte,itens){PROVAS.push({id:"p"+ex,ex:ex,ed:ed,nome:ex+"º Exame, "+ed,peca:nome,topico:topico,prazo:prazo,pdf:pdf,fonte:fonte,itens:itens.map(function(i){return{n:i[0],t:i[1],pts:i[2],q:i[3],r:i[4],aviso:i[5]||"",nula:i[3]==="Questão anulada"}})})};
var F="https://oab.fgv.br/arq/",O="https://s.oab.org.br/arquivos/";

P(47,"2026.2","Contrarrazões de apelação","r-contra","8 dias. Último dia: 05/10/2026",O+"2026/10/8088f3f2-beb7-4f82-90bc-50437b4b3b47.pdf",O+"2026/11/1cf9dfc9-52a0-4c92-986c-227d1d993c49.pdf",[
["P1","r-contra",1.00,"Peça certa, endereçamento, prazo e pedidos","Contrarrazões de apelação, art. 600 do CPP, com interposição ao Júri de Campo Belo e razões ao Tribunal. Pedir que o recurso não seja provido e que a absolvição seja mantida."],
["P2","r-apel",0.55,"Limite do recurso contra decisão do júri","O tribunal só examina o que foi indicado na interposição. Súmula 713 do STF."],
["P3","o-nul",0.25,"Nulidade que a acusação não alegou na hora","Houve preclusão, arts. 571 e 572 do CPP."],
["P4","o-jur",0.80,"Contagem dos votos interrompida","É regular e protege o sigilo das votações, arts. 483, §§ 1º e 2º, e 489 do CPP."],
["P5","g-ili",0.80,"Tese de mérito que sustenta a absolvição","Rita agiu em legítima defesa, arts. 23, II, e 25 do CP. A decisão tem apoio na prova."],
["P6","o-jur",0.80,"Acusação diz que o veredito contraria a prova","Não contraria de forma manifesta. Os jurados escolheram uma versão que tem apoio nos autos, art. 593, III, d, do CPP."],
["P7","o-jur",0.80,"O que o tribunal poderia fazer no máximo","Só mandar a novo júri, e não condenar, art. 593, § 3º, do CPP."],
["1A","o-inc",0.60,"Sequestro de imóvel comprado dez anos antes do crime","Não cabe. O bem não foi comprado com o proveito da infração, arts. 125 e 130, I, do CPP."],
["1B","e-org",0.65,"Denúncia por lavagem sem ocultação","Atipicidade. Usar o proveito do crime é esgotamento dele, e não lavagem, art. 1º da Lei 9.613/1998."],
["2A","e-adm",0.65,"Reparação do dano no peculato culposo","Extingue a punibilidade se vem antes da sentença irrecorrível, art. 312, § 3º, do CP."],
["2B","o-jec",0.60,"Benefício possível antes da denúncia","Transação penal, art. 76 da Lei 9.099/1995, porque a pena máxima não passa de 2 anos."],
["3A","r-emb",0.60,"Recurso contra acórdão não unânime contra o réu","Embargos infringentes, art. 609, parágrafo único, do CPP."],
["3B","n-con",0.65,"Tese sobre a soma das penas","Crime continuado, art. 71 do CP: uma pena só, com aumento."],
["4A","o-cit",0.65,"Condenação por fato fora da denúncia","Nulidade por falta de correlação. Era preciso aditar, art. 384 do CPP."],
["4B","n-dos",0.60,"Reincidência e confissão na segunda fase","As duas se compensam, art. 67 do CP e Súmula 545 do STJ."]]);

P(46,"2026.1","Resposta à acusação","c-resp","10 dias. Último dia: 18/06/2026",F+"649/516143_OAB46%20-%20B005%20(DIREITO%20PENAL).pdf",F+"649/369161_OAB%2046%20-%20PADR%c3%83O%20DE%20RESPOSTA%20-%20B005%20-%20DIREITO%20PENAL.pdf",[
["P1","c-resp",0.95,"Peça certa, prazo, pedidos e testemunhas","Resposta à acusação, arts. 396 e 396-A do CPP, com pedido de rejeição, de absolvição sumária e rol de até 8 testemunhas, art. 401."],
["P2","o-aca",1.10,"Denúncia que não descreve a conduta","Inépcia, arts. 41 e 395, I, do CPP."],
["P3","o-aca",0.30,"Falta de prova mínima","Ausência de justa causa, art. 395, III, do CPP."],
["P4","o-pro",1.25,"Mensagens lidas no celular sem ordem do juiz","Prova ilícita, art. 5º, XII e LVI, da CF e art. 157 do CPP. Deve sair do processo."],
["P5","e-org",1.40,"Milícia formada para cometer contravenção","Atipicidade. O art. 288-A do CP exige finalidade de cometer crimes do Código Penal. Absolvição sumária, art. 397, III, do CPP."],
["1A","g-iter",0.65,"Agente que desiste antes de consumar","Desistência voluntária, art. 15 do CP: não responde pela tentativa. Atos preparatórios não são puníveis."],
["1B","g-lei",0.60,"Lei municipal que trata de processo penal","É inconstitucional. A matéria é da União, art. 22, I, da CF. O padrão aceitou também a violação de garantias do art. 5º."],
["2A","o-pri",0.60,"Pedido para preso preventivo idoso","Prisão domiciliar, art. 318, I, do CPP."],
["2B","g-erro",0.65,"Qualificadora e erro na execução","Contam as condições da vítima pretendida, art. 73 do CP. A qualificadora ligada à vítima atingida deve cair."],
["3A","n-pun",0.65,"Tempo passado após o trânsito em julgado","Prescrição da pretensão executória, arts. 109, V, 113 e 117, V, do CP."],
["3B","o-exe",0.60,"Perda de todos os dias remidos","Ilegal. O limite é de 1/3, art. 127 da LEP."],
["4A","r-emb",0.60,"Sentença omissa","Embargos de declaração, art. 382 do CPP, em 2 dias."],
["4B","n-sub",0.65,"Benefício que o juiz não analisou","Suspensão condicional da pena, art. 77 do CP."]]);

P(45,"2025.3","Memoriais","c-memo","5 dias",F+"648/510682_OAB45%20-%20B005%20(DIREITO%20PENAL).pdf",F+"648/147181_OAB%2045%20-%20PADR%c3%83O%20DE%20RESPOSTA%20-%20B005%20-%20DIREITO%20PENAL%20-%20NOVO%20FORMATO.pdf",[
["P1","c-memo",0.50,"Peça certa, prazo e pedidos","Memoriais, arts. 403, § 3º, ou 404, parágrafo único, do CPP, com pedidos em ordem subsidiária."],
["P2","g-iter",0.85,"Roubo sem inversão da posse","Tentativa, art. 14, II, do CP. A Súmula 582 do STJ exige inversão da posse para consumar."],
["P3","e-pat",0.75,"Aumento por arma com uso de simulacro","Afastar. O simulacro não é arma de fogo."],
["P4","n-dos",1.85,"Pena-base, confissão e menoridade","Pena-base no mínimo, Súmula 241 do STJ. Compensar com as atenuantes do art. 65, I e III, d, do CP."],
["P5","n-reg",0.55,"Regime inicial","Semiaberto, art. 33, § 2º, b, do CP e Súmula 269 do STJ."],
["P6","n-sub",0.50,"Suspensão da pena com condenação anterior a multa","Cabe sursis, art. 77, § 1º, do CP e Súmula 499 do STF."],
["1A","g-erro",0.65,"Resultado diferente do pretendido, junto com o pretendido","Arts. 74 e 70 do CP: concurso formal, e não soma por dolo."],
["1B","o-aca",0.60,"MP denuncia dano simples","Ilegitimidade. A ação é privada, art. 167 do CP e arts. 395, II, e 564, II, do CPP."],
["2A","o-nul",0.65,"Réu sem intimação para contrarrazoar o RESE","Nulidade, Súmula 707 do STF. Nomear dativo não supre."],
["2B","g-lei",0.60,"Fato que não cabe no tipo da denúncia","Atipicidade, sem analogia contra o réu. O padrão aceitou também estelionato."],
["3A","g-lei",0.65,"Lei mais grave posterior ao fato","Não retroage, art. 5º, XL, da CF."],
["3B","r-apel",0.60,"Nova sentença mais grave após recurso só da defesa","Proibida: reforma para pior indireta, art. 617 do CPP."],
["4A","o-exe",0.65,"Percentual da progressão em crime hediondo","40% para o primário, art. 112, V, da LEP.","O padrão usa a lei da época. Para fato a partir de 25/03/2026, o inciso V pede 70% (Lei 15.358/2026)."],
["4B","o-exe",0.60,"Primeiro pedido de progressão: qual medida","Petição simples ao juiz da execução, art. 66, III, b, da LEP. Ainda não cabe agravo."]]);

P(44,"2025.2","Apelação no Juizado Especial","r-apel","10 dias. Último dia: 15/10/2025",F+"647/714989_OAB44%20-%20B005%20(DIREITO%20PENAL).pdf",O+"2025/11/b9ef8314-0502-4cb7-a0ce-4f111571aa46.pdf",[
["P1","o-jec",1.00,"Peça certa, prazo e destino","Apelação do art. 82 da Lei 9.099/1995, em 10 dias, com razões à Turma Recursal."],
["P2","n-pun",1.00,"Querelante que não pediu a condenação","Perempção, art. 60, III, do CPP e art. 107, IV, do CP."],
["P3","g-erro",1.10,"Réu que imaginou estar sendo atacado","Erro de tipo permissivo, art. 20, § 1º, do CP."],
["P4","g-tip",0.55,"Dano causado sem intenção","Atipicidade. Não existe dano culposo, art. 18, parágrafo único, do CP e art. 386, III, do CPP."],
["P5","n-dos",0.55,"Reincidência por crime militar próprio","Afastar, art. 64, II, do CP."],
["P6","n-reg",0.40,"Regime inicial","Aberto, art. 33, § 2º, c, do CP."],
["P7","n-sub",0.40,"Troca da prisão","Restritiva de direitos ou só multa, arts. 44 e 60, § 2º, do CP. O tipo do art. 163 também prevê multa isolada."],
["1A","n-con",0.65,"Falso usado só para o estelionato","Consunção, Súmula 17 do STJ."],
["1B","o-anp",0.60,"Tempo de serviços no ANPP","Pena mínima, reduzida de 1/3 a 2/3, art. 28-A, III, do CPP."],
["2A","g-cul",0.65,"Agente com 17 anos na data da conduta","Inimputável. Vale o tempo da ação, arts. 4º e 27 do CP e 104 do ECA."],
["2B","o-cit",0.60,"Citação por edital de réu com endereço certo","Nula, arts. 361, 363, § 1º, e 564, III, e, do CPP."],
["3A","n-pun",0.65,"Renúncia em favor de só um dos ofensores","Alcança todos: indivisibilidade, arts. 48 e 49 do CPP e 107, V, do CP."],
["3B","e-adm",0.60,"Exercício arbitrário com contrato que permite a retomada","Atipicidade: havia autorização no contrato."],
["4A","g-cul",0.65,"Agente ameaçado para cometer o crime","Coação moral irresistível, art. 22 do CP. Falta culpabilidade."],
["4B","o-inc",0.60,"Documento falso juntado aos autos","Incidente de falsidade, art. 145 do CPP."]]);

P(43,"2025.1","Contrarrazões de apelação do assistente","r-contra","3 dias, art. 600, § 1º. Último dia: 04/06/2025",F+"646/490620_OAB43%20-%20B005%20(DIREITO%20PENAL).pdf",F+"646/1406219_OAB%2043%20-%20GABARITO%20JUSTIFICADO%20-%20B005%20-%20DIREITO%20PENAL_2.pdf",[
["P1","r-contra",0.95,"Peça certa, prazo e pedidos","Contrarrazões de apelação pelo assistente de acusação, art. 600 do CPP, em 3 dias (§ 1º). Pedir que a condenação seja mantida."],
["P2","e-mp",0.55,"Defesa alega falta de representação","Lesão doméstica é ação incondicionada, art. 41 da Lei 11.340/2006 e Súmula 542 do STJ."],
["P3","e-mp",0.65,"Pergunta ofensiva à vítima negada","Não há cerceamento, art. 400-A, I, do CPP."],
["P4","o-pro",0.65,"Laudo oficial ausente","Laudo médico serve, art. 12, § 3º, da Lei 11.340/2006 e art. 167 do CPP."],
["P5","g-cul",0.65,"Réu embriagado por vontade própria","Não exclui a responsabilidade, art. 28, II, do CP."],
["P6","n-sub",0.65,"Pedido de troca por restritiva de direitos","Não cabe em crime com violência, art. 44, I, do CP e Súmula 588 do STJ."],
["P7","e-mp",0.45,"Pedido de pena só em dinheiro","Proibida, art. 17 da Lei 11.340/2006."],
["P8","n-efe",0.45,"Indenização mínima fixada","Manter, art. 387, IV, do CPP."],
["1A","g-tip",0.60,"Resultado sem ligação com a conduta","Falta nexo causal, art. 13 do CP: atipicidade."],
["1B","o-nul",0.65,"Réu não intimado para escolher advogado e contrarrazoar","Nulidade, Súmula 707 do STF e art. 263 do CPP."],
["2A","o-exe",0.65,"Falta grave criada por ato estadual","Inválida. Só lei federal, art. 5º, XXXIX, e art. 22, I, da CF e art. 49 da LEP."],
["2B","o-exe",0.60,"Regressão decidida pelo diretor","Só o juiz, arts. 48, parágrafo único, 54 e 66, III, b, da LEP."],
["3A","g-ili",0.65,"Agente que lesa um bem para escapar de perigo","Estado de necessidade, arts. 23, I, e 24 do CP."],
["3B","o-jec",0.60,"RESE contra decisão do Juizado","Erro grosseiro. Cabia apelação, art. 82 da Lei 9.099/1995."],
["4A","e-org",0.65,"Denúncia recebida só com delação","Falta prova externa, art. 4º, § 16, II, da Lei 12.850/2013."],
["4B","e-org",0.60,"Organização criminosa com menos de 4 pessoas","Atipicidade, art. 1º, § 1º, da Lei 12.850/2013."]]);

P(42,"2024.3","Resposta à acusação","c-resp","10 dias. Último dia: 06/02/2025",F+"645/513909_B005%20-%20DIREITO%20PENAL(CNS25)%20Tipo%201%20(4).pdf",F+"645/1260162_OAB%2042%20-%20GABARITO%20JUSTIFICADO%20-%20B005%20-%20DIREITO%20PENAL.pdf",[
["P1","c-resp",1.15,"Peça certa, preliminares, prazo e pedidos","Resposta à acusação, arts. 396 e 396-A do CPP. Pedidos de rejeição, de absolvição sumária e de provas, com rol."],
["P2","o-pro",0.95,"Entrada em casa por denúncia anônima","Prova ilícita, art. 5º, XI e LVI, da CF e art. 157 do CPP. Sem ela, falta justa causa, art. 395, III."],
["P3","e-org",0.45,"Denúncia de lavagem sem o crime anterior","Inépcia, art. 41 do CPP e art. 2º, § 1º, da Lei 9.613/1998."],
["P4","o-anp",1.20,"ANPP recusado por condenação antiga","Remessa ao órgão superior, art. 28-A, § 14, do CPP. O réu é primário, art. 64, I, do CP."],
["P5","g-tip",1.25,"Fato que não é crime","Atipicidade e absolvição sumária, art. 397, III, do CPP."],
["1A","g-erro",0.65,"Atirou por achar que seria morto, com descuido","Erro de tipo permissivo vencível, art. 20, § 1º, do CP: homicídio culposo."],
["1B","g-tip",0.60,"Resultado que não veio da conduta","Sem nexo causal, art. 13 do CP."],
["2A","e-mp",0.60,"Pena pecuniária isolada em violência doméstica","Proibida, art. 17 da Lei 11.340/2006."],
["2B","r-apel",0.65,"Vítima não habilitada quer recorrer","Apelação supletiva, 15 dias após o prazo do MP, art. 598 do CPP e Súmula 448 do STF."],
["3A","v-disc",0.60,"Questão anulada","A FGV anulou o item e deu os pontos a todos."],
["3B","r-emb",0.65,"MP opõe embargos infringentes","Não cabem. São só da defesa, art. 609, parágrafo único, do CPP."],
["4A","n-reg",0.65,"Falta de vaga no semiaberto","Não pode ficar em regime pior, Súmula Vinculante 56."],
["4B","n-reg",0.60,"Serviços à comunidade como condição do aberto","Proibido, Súmula 493 do STJ."]]);

P(41,"2024.2","Apelação","r-apel","5 dias. Último dia: 11 ou 13/09/2024",F+"644/523283_B005%20-%20DIREITO%20PENAL(CNS25)%20Tipo%201%20(2).pdf",F+"644/649351_OAB%2041%20-%20B005%20-%20GABARITO%20JUSTIFICADO%20-%20DIREITO%20PENAL.pdf",[
["P1","r-apel",1.00,"Peça certa, prazo e pedidos","Apelação, art. 593, I, do CPP, com interposição ao juiz e razões ao Tribunal."],
["P2","e-org",0.55,"Prazo comum para delator e delatado","Nulidade, art. 4º, § 10-A, da Lei 12.850/2013."],
["P3","o-cit",0.75,"Sentença por juiz que não fez a instrução","Violação da identidade física, art. 399, § 2º, do CPP."],
["P4","e-org",1.20,"Condenação só com delação","Absolvição, art. 386 do CPP, porque falta prova externa, art. 4º, § 16, III, da Lei 12.850/2013."],
["P5","n-dos",0.40,"Duas causas de aumento aplicadas juntas","Pode ficar só a maior, art. 68, parágrafo único, do CP."],
["P6","n-efe",1.10,"Perda de imóvel herdado e da aposentadoria","Bem herdado é lícito, art. 91-A, § 2º, do CP. A aposentadoria não entra no art. 92, I."],
["1A","r-sup",0.60,"Recurso ordinário do MP contra habeas corpus concedido","Não cabe. É só para decisão que nega, art. 105, II, a, da CF."],
["1B","r-apel",0.65,"Tribunal piora a pena em recurso da defesa","Proibido, art. 617 do CPP e Súmula 160 do STF."],
["2A","o-pri",0.60,"Primeiro momento para pedir a soltura","Audiência de custódia, art. 310 do CPP."],
["2B","e-pat",0.65,"Furto de bens jogados fora","Atipicidade: a coisa abandonada não é alheia."],
["3A","e-pes",0.60,"Abandono de incapaz sem perigo real","Atipicidade: o art. 133 do CP exige perigo concreto."],
["3B","o-cit",0.65,"Condenação por fato fora da denúncia","Falta correlação, art. 384 do CPP."],
["4A","n-pun",0.65,"Morte do condenado","Extingue a punibilidade, art. 107, I, do CP."],
["4B","r-rev",0.60,"Filha quer provar a inocência do pai morto","Revisão criminal, arts. 621, III, e 623 do CPP."]]);

P(40,"2024.1","Apelação","r-apel","5 dias. Último dia: 17/05/2024",F+"643/513240_B005%20-%20DIREITO%20PENAL(CNS25)%20Tipo%201%20(1).pdf",F+"643/2840569_B005%20-%20GABARITO%20JUSTIFICADO%20-%20DIREITO%20PENAL.pdf",[
["P1","r-apel",1.00,"Peça certa, prazo e pedidos","Apelação, art. 593, I, do CPP, com duas peças e pedidos em ordem."],
["P2","e-pat",1.20,"Réu usou a coisa e devolveu","Furto de uso: atipicidade, art. 386, III, do CPP."],
["P3","e-pat",0.70,"Qualificadora da escalada","Afastar, porque não houve esforço incomum. Resta furto simples."],
["P4","g-iter",0.70,"Devolução antes da denúncia","Arrependimento posterior, art. 16 do CP: reduz de 1/3 a 2/3."],
["P5","n-con",0.65,"Furtos seguidos e parecidos","Crime continuado, art. 71 do CP."],
["P6","n-reg",0.30,"Regime inicial","Mais brando, art. 33, § 2º, do CP."],
["P7","n-sub",0.45,"Troca da prisão","Restritivas de direitos, art. 44 do CP."],
["1A","c-hc",0.60,"Medida contra ato que ignora súmula vinculante","Habeas corpus ou reclamação ao STF."],
["1B","e-out",0.65,"Sonegação sem lançamento definitivo","Atipicidade, Súmula Vinculante 24."],
["2A","e-mp",0.60,"Delegado fixa fiança em descumprimento de medida protetiva","Só o juiz pode, art. 24-A, § 2º, da Lei 11.340/2006."],
["2B","e-mp",0.65,"Retratação em lesão doméstica","Não cabe. Ação incondicionada, art. 41 da Lei 11.340/2006 e Súmula 542 do STJ."],
["3A","o-anp",0.65,"MP recusa o ANPP","Pedir remessa ao órgão superior, art. 28-A, § 14, do CPP."],
["3B","o-exe",0.60,"Progressão no tráfico privilegiado","Não é hediondo: 16%, art. 112, I e § 5º, da LEP.","Hoje a regra geral do art. 112 é de 1/6 da pena. A tese de que não é hediondo continua."],
["4A","e-out",0.65,"Explosão com morte não desejada","Culpa quanto à morte: explosão com aumento, arts. 251 e 258 do CP, ou homicídio culposo."],
["4B","o-jur",0.60,"Decisão a pedir ao fim da primeira fase","Desclassificação, art. 419 do CPP. O padrão citou também o art. 418."]]);

P(39,"2023.3","Apelação","r-apel","5 dias. Último dia: 15/12/2023",F+"642/1183887_B005%20-%20DIREITO%20PENAL(CNS25)%20Tipo%201.pdf",F+"642/153378_B005%20-%20DIREITO%20PENAL(CNS25).pdf",[
["P1","r-apel",1.00,"Peça certa, prazo e pedidos","Apelação, art. 593, I, do CPP, dirigida ao Juizado de Violência Doméstica, com razões ao Tribunal."],
["P2","o-com",1.15,"Crime a bordo de navio","Incompetência absoluta. É da Justiça Federal, art. 109, IX, da CF e arts. 564, I, e 567 do CPP."],
["P3","n-dos",1.75,"Pena-base, agravante e atenuantes","Pena-base no mínimo. A agravante do art. 61, II, f, repete o tipo. Aplicar menoridade e confissão."],
["P4","n-reg",0.65,"Regime mais duro sem motivo","Aberto, Súmulas 718 e 719 do STF e 440 do STJ."],
["P5","n-efe",0.45,"Perda do cargo","Afastar, porque faltam os requisitos do art. 92, I, do CP."],
["1A","e-org",0.65,"Terrorismo por motivo político","Atipicidade, art. 2º da Lei 13.260/2016."],
["1B","e-org",0.60,"Infiltração na internet sem ordem do juiz","Prova ilícita, arts. 10 e 10-A da Lei 12.850/2013 e art. 157 do CPP."],
["2A","o-inc",0.60,"Dúvida sobre a saúde mental","Incidente de insanidade, art. 149 do CPP."],
["2B","g-cul",0.65,"Réu incapaz de entender o fato","Inimputável, com medida de segurança, arts. 26 e 97 do CP."],
["3A","n-dos",0.60,"Aumento pelo número de majorantes","Exige motivo concreto, Súmula 443 do STJ e art. 68, parágrafo único, do CP."],
["3B","o-pro",0.65,"Prova da menoridade","Documento hábil, Súmula 74 do STJ e art. 155, parágrafo único, do CPP."],
["4A","g-tip",0.65,"Morte por causa nova e independente","Rompe o nexo, art. 13, § 1º, do CP. Responde só pelo que fez."],
["4B","o-cit",0.60,"Réu que se esconde do oficial","Citação por hora certa, art. 362 do CPP."]]);

P(38,"2023.2","Agravo em execução","r-agr","5 dias. Último dia: 01/09/2023",F+"641/1227085_CNS25%20-%20DIREITO%20PENAL.pdf",F+"641/627571_OAB%20XXXVIII%20-%20CNS25%20-%20GABARITO%20JUSTIFICADO%20-%20DIREITO%20PENAL.pdf",[
["P1","r-agr",1.60,"Peça certa, prazo, retratação e pedidos","Agravo em execução, art. 197 da LEP e Súmula 700 do STF, à Vara Federal, com razões ao TRF e pedido de contramandado de prisão."],
["P2","n-con",1.20,"Unificação de penas de crimes seguidos","Crime continuado na execução, art. 71 do CP e art. 111 da LEP."],
["P3","n-con",0.40,"Multa somada","Discutir a aplicação do art. 72 do CP à continuidade."],
["P4","n-sub",0.65,"Conversão das restritivas em prisão","Manter, arts. 69, § 2º, e 44, §§ 4º e 5º, do CP."],
["P5","n-dos",0.65,"Reincidência reconhecida","Afastar: o fato foi anterior ao trânsito, art. 63 do CP."],
["P6","n-reg",0.50,"Regime após a unificação","Regime mais brando, pela pena correta, art. 33 do CP."],
["1A","r-emb",0.65,"Sentença com contradição","Embargos de declaração em 2 dias, art. 382 do CPP."],
["1B","n-reg",0.60,"Regime fechado pela gravidade abstrata","Ilegal, Súmulas 718 e 719 do STF e 440 do STJ."],
["2A","e-mp",0.65,"Vítima quer se retratar da ameaça e da lesão","Só na ameaça, em audiência, art. 16 da Lei 11.340/2006.","Para fato a partir de 10/10/2024, a ameaça contra a mulher por razões do sexo feminino é de ação incondicionada (Lei 14.994/2024)."],
["2B","o-pro",0.60,"Lesão sem exame","Falta o corpo de delito, art. 158 do CPP."],
["3A","g-iter",0.60,"Meio que nunca produziria o resultado","Crime impossível, art. 17 do CP."],
["3B","c-lib",0.65,"Prisão em flagrante de fato atípico","Relaxamento, art. 310, I, do CPP e art. 5º, LXV, da CF."],
["4A","n-pun",0.65,"Reincidência e prazo da prescrição punitiva","Não influi, Súmula 220 do STJ. Contar pelo art. 110 do CP."],
["4B","n-pun",0.60,"Querelante sem pedido de condenação","Perempção, art. 60, III, do CPP."]]);

P(37,"2023.1","Memoriais","c-memo","5 dias. Último dia: 17/04/2023",F+"640/1661181_XXXVII%20Exame%20Penal%20-%20SEGUNDA%20FASE.pdf",F+"640/214285_214285_GABARITO%20JUSTIFICADO%20-%20DIREITO%20PENAL.pdf",[
["P1","c-memo",0.70,"Peça certa, prazo e fechamento","Memoriais, art. 403, § 3º, do CPP, à 5ª Vara Criminal de Barnabeu."],
["P2","g-iter",1.55,"Furto que nunca se consumaria","Crime impossível, art. 17 do CP, e absolvição, art. 386, III, do CPP."],
["P3","e-pat",0.75,"Rompimento de obstáculo sem perícia","Afastar a qualificadora, art. 158 do CPP."],
["P4","n-dos",0.90,"Pena-base, confissão e fração da tentativa","Mínimo legal, atenuante da confissão e redução de 2/3."],
["P5","n-reg",1.10,"Regime de cada réu e detração","Aberto com restritivas para o primário. Semiaberto para o reincidente, Súmula 269 do STJ. Descontar a prisão, art. 387, § 2º, do CPP."],
["1A","o-aca",0.60,"Denúncia sem representação","Rejeição, arts. 25 e 395, II, do CPP."],
["1B","g-erro",0.65,"Agravante pela vítima atingida por engano","Afastar. Vale a vítima pretendida, arts. 20, § 3º, e 73 do CP."],
["2A","r-agr",0.65,"Recurso contra decisão da execução","Agravo em execução, art. 197 da LEP."],
["2B","n-sub",0.60,"Limite da prestação pecuniária","360 salários mínimos, art. 45, § 1º, do CP."],
["3A","o-pro",0.65,"Gravação ambiental feita por terceiro","Ilícita sem ordem judicial, art. 8º-A da Lei 9.296/1996 e art. 157 do CPP."],
["3B","e-pes",0.60,"Injúria em conversa particular","Falta a intenção de ofender: atipicidade."],
["4A","g-pes",0.65,"Comparsa que sabia da arma","A arma é circunstância objetiva e se comunica, art. 30 do CP."],
["4B","r-apel",0.60,"Corréu que não recorreu","Recebe o efeito do recurso, art. 580 do CPP, se o motivo não for pessoal."]]);

/* =====================================================================
   O FECHAMENTO · versão de 02/12/2026: tudo dissertativo.
   As questões de múltipla escolha e os casos do Plantão viraram
   dissertativas curtas (o jogo monta o enunciado e a lista do que uma
   boa resposta contém a partir do banco em dados.js). Aqui ficam:
   1) REESCRITAS: o enunciado aberto das questões que, no formato antigo,
      dependiam das alternativas (as que terminavam em ":" ou pediam
      "qual NÃO é");
   2) CURTAS_NOVAS e LONGAS_NOVAS: o repertório novo, por teoria.
   Situações sem fonte são hipotéticas, criadas para o treino.
   ===================================================================== */

var REESCRITAS = {
  /* chave: teoria + índice em OBJETIVAS; "e:" + id + versão para a pergunta de entrada */
  espelho0: "Resuma a Teoria do Espelho em duas ou três frases: o que ela diz da notícia e do papel do jornalista?",
  espelho2: "A crítica ao Espelho pede que o jornalista abandone a verificação e a precisão? Explique o que continua valendo e o que cai.",
  espelho3: "Uma editora diz: 'Nosso trabalho é mostrar o que aconteceu, sem interpretação'. Que teoria essa frase expressa, e por que ela é insuficiente como explicação do jornalismo?",
  espelho4: "Para Traquina, 'enquanto o acontecimento cria a notícia, a notícia também cria o acontecimento'. Por que essa frase contraria o Espelho? Construir é o mesmo que inventar?",
  espelho5: "A súmula de um jogo registra a expulsão de um jogador. O site A titula 'Expulsão polêmica decide clássico'; o site B, 'Time vence com um a mais'. O que, nesse caso, fica difícil de explicar para quem defende o Espelho?",
  espelho11: "Tuchman descreve procedimentos como aspas, fontes múltiplas e ordem do lide. Para que, segundo ela, esses procedimentos servem? Por que isso ajuda a entender a força do Espelho no discurso profissional?",
  espelho13: "Um repórter diz: 'eu só mostro o que aconteceu'. Avalie a frase: o que ela acerta e o que ela omite?",
  gatekeeper0: "O que David Manning White observou no estudo de 1950 e por que esse estudo é a base do Gatekeeper?",
  gatekeeper2: "Entre as razões anotadas por Mr. Gates estavam espaço disponível, hora de chegada e textos repetidos. O que essas razões indicam sobre a seleção das notícias?",
  gatekeeper3: "Cite três valores-notícia de Galtung e Ruge e explique por que o interesse de um anunciante não está entre eles.",
  gatekeeper4: "Uma agência envia 300 notas em uma noite e o editor de plantão do site escolhe 12. Ele descarta uma nota sobre um festival de cultura indígena: 'ninguém lê isso'. Que teoria descreve a decisão, e por quê?",
  gatekeeper5: "Galtung e Ruge dizem que os fatores de noticiabilidade podem ser aditivos. O que isso significa? Dê um exemplo.",
  organizacional1: "Cite três motivos de conformidade apontados por Breed e explique como eles fazem o repórter seguir a política editorial sem ordem escrita.",
  organizacional3: "Um repórter recém-contratado nunca recebeu ordem nenhuma, mas percebe que as pautas críticas a uma grande rede de supermercados 'dormem' na mesa do editor. Em seis meses, para de propô-las. Que teoria explica o mecanismo dessa mudança, e que prova faltaria para falar em instrumentalismo?",
  organizacional5: "No Tribunal, um grupo disse: 'não é a cultura do jornalista que vai para a matéria, e sim a cultura da empresa'. De que teoria é essa frase? O que a Culturalista responderia?",
  organizacional7: "Dê um exemplo de escolha de pauta que NÃO ilustra o controle organizacional e explique por que ela é de outra teoria.",
  newsmaking0: "Por que, para Tuchman, a objetividade funciona como 'ritual estratégico'? O ritual garante que a verificação foi feita?",
  newsmaking1: "Uma reportagem sobre vacinação ouve um infectologista e um influenciador antivacina, com o mesmo espaço. O jornal diz: 'fomos objetivos, ouvimos os dois lados'. Como o Newsmaking lê esse caso?",
  newsmaking5: "Domingo, redação com três pessoas. Quase tudo que entra vem de releases e boletins oficiais. Um incêndio num bairro afastado, sem nota oficial, só aparece na segunda-feira. Que teoria explica o atraso sem supor má intenção?",
  newsmaking6: "Dois jornais concorrentes saem muito parecidos no mesmo dia. Que pergunta o Newsmaking faria diante disso, e o que ele não consegue explicar sozinho?",
  newsmaking7: "Para que serve o tempo na redação, segundo Schlesinger? Dê um exemplo de como o relógio decide o que vira notícia.",
  agenda0: "De quem é a frase 'a imprensa pode não ter sucesso em dizer às pessoas o que pensar, mas tem sucesso em dizer sobre o que pensar', e como McCombs e Shaw a transformaram em pesquisa?",
  agenda3: "Segundo Entman, enquadrar é selecionar aspectos da realidade para promover quatro coisas. Quais são elas? Por que o lucro do anunciante não entra nessa lista?",
  agenda4: "O mesmo boletim de dengue sai em dois sites. A: 'Explosão de casos: cidade vive epidemia'. B: 'Mutirão da prefeitura visita 40 mil casas'. Os dois deram destaque ao tema. Onde está a diferença entre eles, em termos de teoria?",
  agenda5: "Depois de três semanas de reportagens sobre golpes por aplicativo contra idosos, uma pesquisa mostra que o tema virou o segundo problema mais citado pelos moradores, sem que o número de golpes tenha mudado. De que efeito isso é evidência, e por quê?",
  agenda8: "'A imprensa destaca o aspecto econômico de um tema e deixa o social em segundo plano.' Isso é agendamento ou enquadramento? Explique a diferença.",
  definidores2: "Depois de uma série de furtos de celular no centro, a Secretaria de Segurança dá entrevista coletiva e usa a palavra 'arrastão'. Todos os jornais abrem com a fala do secretário e adotam o termo; comerciantes e moradores aparecem só no fim. Que teoria explica a cobertura, e por quê?",
  culturalista0: "Resuma a Teoria Culturalista em duas ou três frases: de onde vem o sentido que a notícia carrega?",
  culturalista2: "Toda cobertura de enchente na cidade tem a mesma estrutura: a tragédia, o vizinho herói que salvou uma família, a corrente de doações. Que teoria explica a repetição desse enredo, e por que não é preciso falar em interesse do dono?",
  culturalista3: "Todo ano, a festa junina tradicional da cidade é noticiada como 'tradição que resiste ao tempo'. Quem quer explicar isso pela Culturalista deve procurar o quê?",
  culturalista6: "Para a abordagem culturalista, o que a notícia é, principalmente? Dê um exemplo.",
  culturalista7: "Como Bird e Dardenne propõem ver a notícia? Que tipo de enredo se repete no noticiário?",
  instrumentalista0: "Quais são os cinco filtros do modelo de propaganda de Herman e Chomsky? Por que o prazo de fechamento não é um deles?",
  instrumentalista7: "Explique dois dos cinco filtros de Herman e Chomsky com um exemplo de cada.",
  instrumentalista8: "Quando uma análise instrumentalista é sólida, e quando ela é só suspeita?",
  "e:so-erro0": "Dois repórteres cobrem a mesma coletiva e escrevem leads diferentes, ambos exatos. Para o Espelho, como se explicaria a diferença? E como a pesquisa explica?",
  "e:frase-repórter0": "Um repórter diz: 'nós só mostramos o que aconteceu'. Avalie a frase: o que ela acerta e o que ela omite?",
  "e:frase-repórter1": "Um editor afirma: 'eu não interpreto, eu relato'. Que teoria ele defende, e por que ela é insuficiente?"
};

var CURTAS_NOVAS = {
  espelho: [
    { q: "Um portal publica, sobre o mesmo acidente, o título 'Motorista perde o controle e atinge ponto de ônibus'. Outro portal: 'Ponto de ônibus sem proteção é atingido pela terceira vez no ano'. Os dois estão certos. O que isso mostra sobre o Espelho?",
      g: ["Reconhece que os dois títulos são exatos.", "Mostra que cada um escolheu um aspecto (o motorista ou a falta de proteção).", "Conclui que a escolha do destaque não cabe no Espelho."] },
    { q: "Por que a Teoria do Espelho continua tão presente no discurso dos jornalistas, se a pesquisa a critica tanto?",
      g: ["É a ideologia profissional: dá autoridade e credibilidade ao jornalista.", "Separa o jornalista do militante e do publicitário.", "Distingue o valor do ideal (checar, ser preciso) da tese do reflexo."] },
    { q: "Uma estudante diz: 'se a crítica ao Espelho está certa, então o jornalismo é só opinião'. Responda a ela.",
      g: ["Construção não é invenção: os fatos continuam verificáveis.", "A crítica mostra a escolha (seleção, hierarquia, palavras), não a mentira.", "O ideal de precisão continua valendo como método."] }
  ],
  gatekeeper: [
    { q: "Um editor de esportes publica o resultado do time da cidade e descarta os de três times de outras cidades. Que valores-notícia de Galtung e Ruge podem explicar a escolha?",
      g: ["Cita a proximidade (geográfica ou cultural).", "Cita pelo menos mais um valor (elite, continuidade, negatividade ou outro) aplicado ao caso.", "Lembra que, para provar o portão, seria preciso ver o que foi descartado e por quem."] },
    { q: "Por que o Gatekeeper, sozinho, não explica a escolha de um editor que trabalha com página fixa e fechamento às 22h?",
      g: ["O Gatekeeper olha o critério pessoal de quem seleciona.", "Espaço e horário são restrições da organização e da rotina.", "Aponta a teoria que completa a explicação (Organizacional ou Newsmaking)."] },
    { q: "O que significa a hipótese da compensação em Galtung e Ruge? Dê um exemplo do noticiário local.",
      g: ["Um fator fraco pode ser compensado por outro forte.", "Exemplo concreto: um fato pequeno que vira notícia por envolver pessoa famosa, por exemplo.", "Relaciona com a seleção (o fato passa pelo portão)."] }
  ],
  organizacional: [
    { q: "Uma repórter percebe que matérias com fonte do sindicato sempre voltam 'para apurar mais', e as com fonte da empresa saem direto. Ninguém deu ordem. Explique pela Teoria Organizacional.",
      g: ["Socialização: ela aprende a regra pela observação e pelas sanções (o texto que volta).", "Não há ordem escrita, há política aprendida.", "Diz que prova levaria a falar em interesse do dono (Instrumentalista)."] },
    { q: "Soloski fala em dois controles sobre o comportamento do jornalista. Quais são e qual a diferença entre eles?",
      g: ["Profissionalismo (normas da profissão).", "Política editorial (regra de cada empresa).", "As normas circulam entre empresas; a política é de cada casa."] },
    { q: "Em que situações, segundo Breed, o repórter consegue escapar da linha editorial? Dê um exemplo.",
      g: ["Orientação ambígua.", "Domínio da área ou prestígio do repórter.", "Exemplo concreto."] }
  ],
  newsmaking: [
    { q: "Molotch e Lester classificam os acontecimentos. O que é um acontecimento de rotina? Dê um exemplo da cidade.",
      g: ["Acontecimento promovido de propósito por quem o anuncia.", "Exemplo: coletiva, inauguração, lançamento de campanha.", "Diferencia de acidente ou escândalo."] },
    { q: "O que Barbara Phillips quer dizer com 'novidade sem mudança'? Use um exemplo de cobertura repetida.",
      g: ["As rotinas privilegiam o fato singular e atual.", "Somem as continuidades e as causas estruturais.", "Exemplo: o buraco, o alagamento ou o acidente que volta como 'novidade' toda semana."] },
    { q: "Um site publica, numa tarde, cinco notas tiradas do boletim da polícia e nenhuma sobre o bairro que não tem delegacia. Explique pela rede de captação.",
      g: ["A rede são os pontos fixos onde a redação mantém contato.", "O que acontece fora da rede tem menos chance de virar notícia.", "Não é preciso supor intenção de esconder."] }
  ],
  agenda: [
    { q: "Dois sites noticiam a mesma alta no preço do ônibus. Um fala do 'impacto no bolso do trabalhador'; o outro, do 'equilíbrio das contas da concessionária'. Isso é agendamento ou enquadramento? Explique.",
      g: ["Os dois agendaram o mesmo tema (mesma saliência).", "Diferença de enquadramento: problema definido de modos distintos.", "Usa pelo menos uma das funções de Entman (problema, causa, juízo, solução)."] },
    { q: "Por que o enquadramento é chamado de segundo nível do agendamento?",
      g: ["O primeiro nível é sobre que temas ganham saliência (sobre o que pensar).", "O segundo é sobre que atributos do tema ganham destaque (como pensar).", "Exemplo."] },
    { q: "Uma série de reportagens sobre falta de remédio nos postos é seguida por aumento de reclamações na ouvidoria. Por que isso, sozinho, não prova agendamento?",
      g: ["Agendamento é transferência de saliência da mídia para o público.", "Falta medir a agenda do público antes e depois.", "Aponta explicação alternativa (a falta de remédio aumentou de fato, por exemplo)."] }
  ],
  definidores: [
    { q: "Num apagão, as primeiras matérias citam só a concessionária, que fala em 'evento climático'. Por que a primeira definição pesa tanto, segundo Hall?",
      g: ["A fonte institucional fala primeiro, com acesso e credibilidade.", "As demais vozes passam a reagir a essa definição.", "A imprensa traduz e pode reforçar a definição."] },
    { q: "Explique o papel da mídia na espiral do silêncio com um exemplo fora da política.",
      g: ["Medo do isolamento e percepção do clima de opinião.", "A mídia ajuda a formar a percepção do que é maioria.", "Exemplo concreto fora da política."] },
    { q: "Uma cobertura mostra só torcedores a favor de proibir torcida visitante. Por que isso não basta para afirmar que houve espiral do silêncio?",
      g: ["Mostrar a cobertura não é mostrar o silêncio.", "Seria preciso evidência de que as pessoas se calaram por perceber-se minoria.", "Menciona o núcleo duro ou outra explicação."] }
  ],
  culturalista: [
    { q: "Na cobertura de aprovação no vestibular, o enredo é sempre o do aluno pobre que venceu as dificuldades. Explique pela Culturalista e aponte um custo dessa narrativa.",
      g: ["Enredo reconhecível (superação) e valores compartilhados.", "O enredo agrada a jornalistas e leitores, sem precisar de ordem de ninguém.", "Custo: some a discussão estrutural (acesso, vagas, política pública)."] },
    { q: "Qual é a diferença entre a regra da casa (Organizacional) e o valor compartilhado (Culturalista)? Dê um exemplo de cada.",
      g: ["A regra da casa vale dentro de uma empresa.", "O valor compartilhado atravessa todos os veículos e o público.", "Um exemplo de cada."] },
    { q: "Qual é o limite de uma análise culturalista feita só com os textos publicados?",
      g: ["O texto mostra a narrativa, não como o público a interpretou.", "A recepção pede pesquisa própria.", "Exemplo ou cautela na conclusão."] }
  ],
  instrumentalista: [
    { q: "O que é o 'flak' no modelo de Herman e Chomsky? Dê um exemplo fora da política.",
      g: ["Reações negativas organizadas contra a mídia (campanhas, processos, pressões).", "Disciplinam a cobertura, tornando certos temas caros.", "Exemplo concreto fora da política."] },
    { q: "Um portal elogia todas as semanas o shopping que patrocina seu caderno de fim de semana. Que perguntas você faria antes de concluir que é instrumentalismo?",
      g: ["Quem é o dono ou o anunciante e qual o interesse.", "Onde o interesse aparece no texto (fontes, títulos, omissões).", "Comparação com outros veículos ou com outros shoppings."] },
    { q: "Explique o contraponto de Adelmo Genro Filho ao instrumentalismo.",
      g: ["Jornalismo como forma social de conhecimento, centrada no singular.", "Reconhece o peso do capital, mas não reduz o jornalismo a instrumento.", "Exemplo ou juízo comparativo."] }
  ]
};

var LONGAS_NOVAS = {
  espelho: [
    { q: "Um jornal publica a foto de uma fila enorme num posto de saúde; outro, a foto da mesma fila vista de longe, que parece pequena. As duas fotos são verdadeiras. Avalie pelo Espelho e por uma teoria rival, e diga qual explica melhor.",
      g: ["Define o Espelho e reconhece o que ele acerta (as fotos são verdadeiras).", "Mostra que o enquadramento da foto já é escolha.", "Usa uma rival com evidência (Agendamento e enquadramento ou Newsmaking).", "Conclui qual teoria explica melhor e por quê.", "Evita supor má-fé."] }
  ],
  gatekeeper: [
    { q: "Uma editora tem doze pautas e espaço para três. Escolhe o show de um cantor famoso, a morte de um ciclista e a abertura de uma loja. Explique pelo Gatekeeper (com valores-notícia) e por uma rival que olhe a organização. Qual explica melhor?",
      g: ["Gatekeeper: seleção, critérios em boa parte pessoais e valores-notícia nomeados.", "Rival (Organizacional ou Newsmaking) com o que ela acrescenta (espaço, prazo, regra da casa).", "Diz que prova seria preciso para cada uma.", "Juízo comparativo claro."] }
  ],
  organizacional: [
    { q: "Numa redação, ninguém proíbe nada, mas quem escreveu sobre os atrasos da obra do dono do jornal foi transferido para outra editoria. Desde então, ninguém toca no assunto. Explique pela Organizacional e pela Instrumentalista, e diga que evidência separa uma da outra.",
      g: ["Organizacional: socialização, sanção e carreira (Breed).", "Instrumentalista: interesse do dono como filtro (Herman e Chomsky).", "Evidência que decide: ordem, vínculo, comparação com outros temas.", "Conclui com posição."] }
  ],
  newsmaking: [
    { q: "Durante uma greve de ônibus, a cobertura ouve quase só a empresa e a prefeitura, que dão coletiva todos os dias às 10h. Os grevistas aparecem pouco. Explique pelo Newsmaking e por uma teoria rival, sem supor má-fé.",
      g: ["Rotina, fonte regular e tempo (a coletiva das 10h organiza o dia).", "Rede de captação: quem não dá coletiva fica de fora.", "Rival com evidência (Definidores primários ou Instrumentalista, com a prova que exigiria).", "Conclui sem supor má-fé."] }
  ],
  agenda: [
    { q: "Três jornais tratam da mesma onda de calor. Um fala em 'recorde de temperatura'; outro, em 'idosos internados'; o terceiro, em 'falta de árvores nos bairros pobres'. Explique pelo agendamento e pelo enquadramento, usando as funções de Entman.",
      g: ["Agendamento: os três puseram o calor na pauta.", "Enquadramento: cada um destaca um aspecto.", "Usa pelo menos duas funções de Entman (problema, causa, juízo, solução).", "Não conclui por interesse do dono sem evidência."] }
  ],
  definidores: [
    { q: "Depois de uma série de afogamentos numa represa, a prefeitura fala em 'imprudência dos banhistas', e todas as matérias repetem a expressão. Explique pelos definidores primários e proponha uma cobertura que dividisse a definição.",
      g: ["Prefeitura como definidora primária (acesso, credibilidade, primeira palavra).", "A imprensa traduz e reforça a expressão.", "Propõe vozes e dados alternativos (sinalização, salva-vidas, moradores).", "Evita acusar má-fé."] }
  ],
  culturalista: [
    { q: "Na morte de um comerciante tradicional do centro, todos os veículos contam a mesma história: imigrante, trabalho duro, 'o último de uma era'. Explique pela Culturalista e por uma rival, e diga o que cada uma deixa de explicar.",
      g: ["Enredo e valores compartilhados (Bird e Dardenne).", "Rival (Newsmaking ou Gatekeeper) com o que ela explica.", "Limite de cada uma.", "Evidência do caso (as palavras repetidas)."] }
  ],
  instrumentalista: [
    { q: "Um portal cujo maior anunciante é uma construtora publica a queda de uma marquise numa obra dessa construtora só com a nota da empresa. Outro portal ouve operários e o sindicato. Explique pela Instrumentalista, diga que prova ainda falta e compare com a Organizacional.",
      g: ["Filtro da publicidade com marca no texto (só a nota da empresa).", "Comparação com o outro portal como evidência.", "Prova que falta (outros casos, contato com o anunciante).", "Compara com a Organizacional e conclui sem afirmar além da prova."] }
  ]
};

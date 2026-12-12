// Edite os valores abaixo e salve. Guia completo de campos: README.md
// Cuidado: mantenha aspas, vírgulas e colchetes. O Descanso/estado do jogo (PV, espaços, anotações) fica salvo no aparelho do jogador.
window.PERSONAGEM = {
  "id": "Dyll",
  "nome": "Dyll",
  "titulo": "Dyll (Ydel)",
  "raca": "Githzerai",
  "classe": "Feiticeira",
  "subclasse": "da Linhagem Dracônica",
  "nivel": 9,
  "xp": {
    "atual": 0,
    "proximo": 16000
  },
  "imagens": ["img/dyll.png"],
  "pv": {
    "max": 81,
    "nota": "Máximo por nível: 9 × (6 + 2 Con + 1 Resiliência Dracônica)"
  },
  "mensagemResistir": "Eles deram a vida para me proteger... Eu não vou cair antes de apagar cada sombra que eu trouxe para este mundo!",
  "antecedente": {
    "nome": "A Eremita",
    "texto": "Arrancada dos planos astrais e submetida aos laboratórios abissais, você teve a essência de dragões das tempestades e dos mares profundos enxertada em sua linhagem Githzerai. Escapando do laboratório antes que sua mente fosse quebrada, carregando um poder dracônico no seu sangue.",
    "atributos": "+2 Car · +1 Des"
  },
  "idiomas": "Você pode falar, ler e escrever: Comum • Gith • Dracônico",
  "tracosRaciais": [
    [
      "Disciplina Mental (Githzerai)",
      "Você possui <b>Vantagem</b> em testes de resistência para evitar ou encerrar as condições <b>Enfeitiçado</b> e <b>Amedrontado</b> (essencial contra a Presença Aterradora de dragões malignos e controles mentais)."
    ],
    [
      "Resistência Psíquica",
      "Você possui <b>Resistência a dano Psíquico</b>."
    ],
    [
      "Psiônicos Githzerai",
      "Você conhece o truque <b>Mãos Mágicas</b> (a mão é invisível quando você a conjura). Além disso, pode conjurar <b>Escudo Arcano (Shield)</b> 1x/dia e <b>Detectar Pensamentos (Detect Thoughts)</b> 1x/dia sem gastar espaços de magia (recupera no Descanso Longo)."
    ],
    [
      "Velocidade",
      "Sua velocidade base de caminhada é de <b>9m</b> (6 quadrados no grid)."
    ]
  ],
  "historiaTitulo": "A Cicatriz do Mar Suspenso",
  "historia": [
    "A Queda do Mar Suspenso:",
    "Ydel... era assim que meus acolhedores me chamavam. Mas nem sempre esse foi o nome dado a mim. Tenho vagas memórias de um lugar muito além do plano material: o Mar Suspenso, lar onde criaturas como eu — os Githzerais — viviam em harmonia ao lado de Genasis e Changelings. Mas não são memórias boas. Lembro-me apenas de um massacre que destruiu cidades e fortalezas; eu era muito pequena, não sei ao certo como tudo começou, mas sei que fui arrancada do meu lar por figuras sombrias que ainda hoje não consigo identificar. Por anos, cresci trancada em câmaras frias e metálicas, submetida a rituais dolorosos que fundiram sangue e energia de uma criatura que carregava um poder tempestuoso diretamente na minha mente e no meu corpo.",
    "O Refúgio sob as Árvores:",
    "Quando a energia implantada rompeu meu limite, perdi o controle. Em uma explosão de plasma, destruí todo o setor do laboratório onde me mantinham — uma ala repleta de tanques estilhaçados e criaturas deformadas, experimentos inacabados dos meus captores. Na confusão, escapei por uma fenda para este mundo, conhecido como Plano Material. Passei um tempo sozinha no ermo, escondendo minhas escamas e o brilho azulado dos meus olhos, até encontrar abrigo em um vilarejo habitado por elfos e dríades. Lá, durante anos, não fui tratada como uma aberração, mas como família. Sob os cuidados de Ludwige e dos seus, ganhei o nome Ydel e aprendi, pela primeira vez, a amar este mundo e a acalmar a tempestade dentro de mim.",
    "A Cicatriz de Ludwige:",
    "Anos depois, vivendo aquele paraíso na Terra, toda aquela paz virou cinzas. Aberrações idênticas às que vi nos tanques destruídos emergiram do ermo e avançaram sobre o nosso vilarejo e cidadelas vizinhas. Quando atacaram o nosso lar, o pavor de perder o controle do meu próprio poder me paralisou — eu hesitei no momento em que mais precisavam de mim. Para me proteger, Ludwige e sua família se colocaram diante das garras daqueles monstros, sacrificando as próprias vidas para que eu sobrevivesse. É o maior arrependimento da minha vida: não ter ajudado quando precisavam de mim. Hoje, carrego o nome gravado na minha antiga cela — Dyll — como um lembrete da minha falha. Cada noite sou assombrada pela certeza de que a minha fuga trouxe essas criaturas para cá, e a minha covardia matou a Lud. Agora caço os rastros dessas aberrações para descobrir de onde vêm. Eu pagaria qualquer preço para ter novamente a chance de salvar quem eu não fui capaz de proteger."
  ],
  "personalidade": [
    [
      "Recurso: Descoberta",
      "“Após descobrir que você é um experimento, qualquer vacilo pode custar a sua própria vida mas isso não é o que mais te assusta. O que realmente te incomoda é saber que aquele que exilaram você do seu próprio lar te transformando em outra coisa antinatural, estão por ai, impunes!”"
    ],
    [
      "Como ela é",
      "“Calculista e independente. A disciplina Githzerai mantém sua postura serena como águas profundas na maior parte do tempo, mas o sangue dracônico implantado faz sua magia explodir como um maremoto elétrico sempre que alguém ameaça sua liberdade ou seus aliados.”"
    ],
    [
      "Hábito · Foco na Respiração",
      "Antes de liberar uma magia poderosa, fecha os olhos por uma fração de segundo e exala uma leve faísca azulada pelos lábios para alinhar sua mente psiônica ao caos dracônico.”"
    ],
    [
      "Ideal · Autodeterminação",
      "“Não importa quem forjou esta tempestade dentro de mim; sou eu quem decide onde o raio vai cair.”"
    ],
    [
      "Defeito · Impulso Destrutivo",
      "“Diante de aberrações que lembram os tanques daquele laboratório, tende a gastar seus recursos arcanos mais fortes rápido demais para pulverizar a ameaça antes que ela reaja.”"
    ],
    [
      "Lema",
      "“Minha mente é um oceano calmo; minha magia é o plasma que rasga os céus.”"
    ]
  ],
  "atributos": [
    {
      "sigla": "FOR",
      "nome": "Força",
      "valor": 9,
      "mod": -1,
      "sg": -1,
      "sgProf": false,
      "desc": "Potência física: levantar, empurrar, puxar ou quebrar.",
      "pericias": [
        {
          "nome": "Atletismo",
          "bonus": -1,
          "desc": "Pular longe, nadar em águas agitadas, escalar."
        }
      ]
    },
    {
      "sigla": "DES",
      "nome": "Destreza",
      "valor": 16,
      "mod": 3,
      "sg": 3,
      "sgProf": false,
      "desc": "Agilidade, reflexos e defesa dracônica natural.",
      "pericias": [
        {
          "nome": "Acrobacias",
          "bonus": 3,
          "desc": "Manter-se em pé, manobras aéreas ou acrobacias."
        },
        {
          "nome": "Furtividade",
          "bonus": 3,
          "desc": "Mover-se sem ser notado."
        },
        {
          "nome": "Prestidigitação",
          "bonus": 3,
          "desc": "Ocultar objetos, truques de mão."
        }
      ]
    },
    {
      "sigla": "CON",
      "nome": "Constituição",
      "valor": 14,
      "mod": 2,
      "sg": 6,
      "sgProf": true,
      "desc": "Saúde, pontos de vida e testes de Concentração (com proficiência).",
      "pericias": []
    },
    {
      "sigla": "INT",
      "nome": "Inteligência",
      "valor": 10,
      "mod": 0,
      "sg": 0,
      "sgProf": false,
      "desc": "Raciocínio, memória e conhecimento arcano.",
      "pericias": [
        {
          "nome": "Arcanismo",
          "bonus": 4,
          "desc": "Magias, experimentos arcanos e planos de existência."
        },
        {
          "nome": "História",
          "bonus": 0,
          "desc": "Eventos históricos, pessoas e culturas."
        },
        {
          "nome": "Investigação",
          "bonus": 0,
          "desc": "Achar pistas ou deduzir como algo funciona."
        },
        {
          "nome": "Natureza",
          "bonus": 0,
          "desc": "Terreno, plantas, animais e clima."
        },
        {
          "nome": "Religião",
          "bonus": 4,
          "desc": "Deuses, rituais e símbolos sagrados."
        }
      ]
    },
    {
      "sigla": "SAB",
      "nome": "Sabedoria",
      "valor": 12,
      "mod": 1,
      "sg": 1,
      "sgProf": false,
      "desc": "Percepção e intuição.",
      "pericias": [
        {
          "nome": "Intuição",
          "bonus": 5,
          "desc": "Perceber humor e intenções."
        },
        {
          "nome": "Lidar com Animais",
          "bonus": 1,
          "desc": "Acalmar ou treinar um animal."
        },
        {
          "nome": "Medicina",
          "bonus": 6,
          "desc": "Diagnosticar doenças e causas de morte."
        },
        {
          "nome": "Percepção",
          "bonus": 5,
          "desc": "Notar o que passa despercebido."
        },
        {
          "nome": "Sobrevivência",
          "bonus": 1,
          "desc": "Rastros, comida, trilhas e perigos naturais."
        }
      ]
    },
    {
      "sigla": "CAR",
      "nome": "Carisma",
      "valor": 20,
      "mod": 5,
      "sg": 9,
      "sgProf": true,
      "desc": "Força de vontade, presença e poder de conjuração dracônica.",
      "pericias": [
        {
          "nome": "Atuação",
          "bonus": 5,
          "desc": "Contar história, tocar música, atuar."
        },
        {
          "nome": "Enganação",
          "bonus": 5,
          "desc": "Mentira convincente ou disfarce."
        },
        {
          "nome": "Intimidação",
          "bonus": 9,
          "desc": "Impor respeito com aura dracônica."
        },
        {
          "nome": "Persuasão",
          "bonus": 9,
          "desc": "Convencer com firmeza e magnetismo."
        }
      ]
    }
  ],
  "talentos": [
    [
      "Talento · Nível 4",
      [
        [
          "Adepto Elemental (Plasma Azul / Fogo)",
          "O plasma superaquecido implantado pelo os captores do laboratório rompe qualquer barreira elemental:<br>• Ignorar Resistência: Suas magias de Plasma Azul (regra de dano de Fogo) ignoram completamente a Resistência elemental dos inimigos;<br>• Plasma Implacável: Sempre que você rolar um 1 em qualquer dado de dano de uma magia de Plasma Azul/Fogo, você trata o resultado como 2."
        ]
      ]
    ],
    [
      "Talento · Nível 8",
      [
        [
          "Incremento no Valor de Habilidade (+2 Carisma)",
          "O domínio total sobre sua mutação dracônica elevou seu Carisma ao ápice (20), maximizando o dano, a CD e o acerto de todas as suas magias, além de elevar sua CA natural para 18."
        ]
      ]
    ]
  ],
  "habilidadesClasse": [
    [
      "Feiticeira · Nível 1",
      [
        [
          "Feitiçaria Inata (Innate Sorcery · PHB'24)", "Como uma Ação Bônus (2 vezes por Descanso Longo, dura 1 minuto), você libera a energia tempestuosa e o plasma azul do experimento dracônico em seu corpo:<br>• CD Aumentada: A CD de resistência de todas as suas magias de Feiticeira sobe em +1 (passando de 17 para 18);<br>• Mira Perfeita: Você tem Vantagem em todas as jogadas de ataque mágico que fizer enquanto estiver neste estado (somado ao +11 da Varinha do Mago de Guerra +2, você praticamente não erra)."
        ],
        [
          "Conjuração (14 Magias Preparadas + 8 Dracônicas)",
          "Você usa Carisma (+5) como atributo de conjuração (CD base 17 | Ataque Mágico +11 com a Varinha do Mago de Guerra +2). Você possui 14 magias preparadas à escolha + 8 magias exclusivas da Linhagem Dracônica sempre preparadas."
        ]
      ]
    ],
    [
      "Feiticeira · Nível 2 e 5",
      [
        [
          "Fonte de Magia (9 Pontos de Feitiçaria)",
          "Você possui 9 Pontos de Feitiçaria (recuperados em Descanso Longo).<br>• Converter Espaços em Pontos: Como Ação Bônus, transforma um espaço de magia em Pontos de Feitiçaria iguais ao nível do espaço; <br>• Criar Espaços de Magia: Como Ação Bônus, gasta Pontos para criar espaços(1º: 2 pts | 2º: 3 pts | 3º: 5 pts | 4º: 6 pts | 5º: 7 pts);<br>• Restauração Feiticeira(Nível 5): 1x por Descanso Longo, ao terminar um Descanso Curto, você recupera até 4 Pontos de Feitiçaria gastos."
        ]
      ]
    ],
    [
      "Feiticeira · Nível 3 · Linhagem Dracônica",
      [
        [
          "Resiliência Dracônica (PHB'24)",
          "A mutação dracônica fortaleceu seu corpo permanentemente:<br>• Pontos de Vida Extras: Seu máximo de PV aumenta em + 1 por nível(+9 PV no nível 9, totalizando 81 PV);<br>• Escamas Naturais(Sem Armadura): Enquanto não estiver usando armadura, sua Classe de Armadura(CA) base é igual a 10 + Mod.Des(3) + Mod.Car(5) = 18."
        ],
        [
          "Metamagia (2 Opções)",
          "Você molda suas magias gastando Pontos de Feitiçaria:<br>• Magia Acelerada(2 Pontos): Muda o tempo de conjuração de uma magia de 1 Ação para 1 Ação Bônus(permite soltar uma Esfera de Plasma Azul + um Disparo de Plasma no mesmo turno);<br>• Magia Transmutada(1 Ponto): Ao conjurar uma magia que cause dano elemental(Ácido / Água, Frio, Fogo / Plasma, Elétrico, Veneno ou Trovejante), você muda o tipo de dano para outro elemento da lista(ex: transformar Cone de Frio em dano de Plasma Azul / Fogo para somar + 5 e ignorar resistências)."
        ]
      ]
    ],
    [
      "Feiticeira · Nível 6 · Linhagem Dracônica",
      [
        [
          "Afinidade Elemental (Plasma Azul / Fogo)",
          "Sua conexão com o núcleo de plasma do experimento atinge o auge:<br>• Dano Maximizado: Sempre que você conjurar uma magia de Plasma Azul(regra de dano de Fogo), você soma seu modificador de Carisma(+5) a uma rolagem de dano daquela magia;<br>• Resistência Elemental(1 Ponto): Quando você conjurar uma magia de Plasma Azul / Fogo, pode gastar 1 Ponto de Feitiçaria(sem ação) para ganhar Resistência a dano de Fogo por 1 hora."
        ]
      ]
    ],
    [
      "Feiticeira · Nível 7",
      [
        [
          "Feitiçaria Encarnada (Sorcery Incarnate)",
          "Se você já gastou seus 2 usos de Feitiçaria Inata, pode ativá-la novamente gastando 2 Pontos de Feitiçaria. Além disso, enquanto sua Feitiçaria Inata estiver ativa, você pode usar até duas opções de Metamagia diferentes na mesma magia!"
        ]
      ]
    ]
  ],
  "usos": [
    {
      "id": "pf",
      "nome": "Pontos de Feitiçaria",
      "max": 9,
      "curto": false
    },
    {
      "id": "fi",
      "nome": "Feitiçaria Inata (1 min)",
      "max": 2,
      "curto": false
    },
    {
      "id": "rf",
      "nome": "Restauração Feiticeira",
      "max": 1,
      "curto": true
    },
    {
      "id": "esc",
      "nome": "Escudo Arcano (Raça)",
      "max": 1,
      "curto": false
    },
    {
      "id": "det",
      "nome": "Detectar Pensamentos",
      "max": 1,
      "curto": false
    }
  ],
  "magias": {
    "lista": [
      {
        "nome": "Lança de Plasma Azul (Fire Bolt)",
        "circulo": 0,
        "dominio": false,
        "meta": "Truque · Ação · 36m",
        "texto": "Dispara um feixe concentrado de Plasma Azul superaquecido pela sua Varinha do Mago de Guerra.<br>• Ataque e Dano: +11 para acertar(ignora meia cobertura; tem Vantagem se Feitiçaria Inata estiver ativa), causando 2d10 + 5(Afinidade Elemental) de dano de Plasma/ Fogo(ignora resistência e trata 1s como 2s)."
      },
      {
        "nome": "Explosão Elemental (Sorcerous Burst · PHB'24)",
        "circulo": 0,
        "dominio": false,
        "meta": "Truque · Ação · 36m",
        "texto": "Molda energia pura do seu experimento em uma esfera explosiva de Gelo, Relâmpago, Água Ácida ou Plasma Azul.<br>• Dano Explosivo: +11 para acertar, causando 2d8 + 5(se Plasma / Fogo).Sempre que rolar um 8 no dado de dano, rola + 1d8 adicional(até 5 dados extras)!"
      },
      {
        "nome": "Toque Chocante (Shocking Grasp)",
        "circulo": 0,
        "dominio": false,
        "meta": "Truque · Ação · Corpo a Corpo (Relâmpago)",
        "texto": "Descarga de relâmpagos azuis nas mãos para escapar de cercos sem gastar espaços:<br>• Ataque e Dano: +11 para acertar, causando 2d8 de dano Elétrico e impedindo o alvo de usar Reações até o início do próximo turno dele(você pode recuar sem tomar ataque de oportunidade)."
      },
      {
        "nome": "Moldar Água & Mãos Mágicas (Invisível)",
        "circulo": 0,
        "dominio": false,
        "meta": "Truques Utilitários · Água / Githzerai",
        "texto": "• Moldar Água (Shape Water): Controla, congela, cria formas ou move até 1,5m cúbico de água a até 9m.<br>• Mãos Mágicas(Raça): Cria uma mão telecinética invisível a até 9m."
      },
      {
        "nome": "Absorver Elementos (Absorb Elements)",
        "circulo": 1,
        "dominio": false,
        "meta": "1º Círculo · Reação · Defesa Elemental",
        "texto": "Quando você sofrer dano de Ácido, Frio, Fogo, Elétrico ou Trovejante (como sopros de dragões), use sua Reação para ganhar Resistência a esse elemento até o início do seu próximo turno. Além disso, o próximo ataque corpo a corpo que você acertar causa +1d6 de dano extra daquele mesmo elemento."
      },
      {
        "nome": "Orbe Cromática (Chromatic Orb · Dracônica)",
        "circulo": 1,
        "dominio": true,
        "meta": "1º Círculo · Ação · 27m (Sempre Preparada)",
        "texto": "Arremessa uma esfera líquida e elétrica de energia dracônica (Gelo, Relâmpago, Água Ácida ou Plasma Azul/Fogo).<br>• Ataque e Dano: +11 para acertar, causando 3d8 + 5(se Plasma / Fogo).No PHB 2024, se você rolar dois números iguais nos d8, a orbe ricocheteia automaticamente para outro alvo a até 9m!"
      },
      {
        "nome": "Comando (Command · Dracônica PHB'24)",
        "circulo": 1,
        "dominio": true,
        "meta": "1º Círculo · Ação · 18m (Sempre Preparada)",
        "texto": "Você profere uma palavra de autoridade dracônica com voz trovejante (ex: Fuja, Ajoelhe, Largue, Pare). O alvo faz teste de Sabedoria (CD 17/18) ou obedece a ordem no próximo turno dele."
      },
      {
        "nome": "Escudo Arcano (Shield)",
        "circulo": 1,
        "dominio": false,
        "meta": "1º Círculo · Reação (+1x/dia Grátis pela Raça)",
        "texto": "Quando for atingida por um ataque, uma barreira translúcida de água pressurizada e força psiônica surge ao seu redor, dando +5 na CA (elevando sua CA de 18 para 23) até o início do seu próximo turno."
      },
      {
        "nome": "Mísseis Mágicos (Magic Missile)",
        "circulo": 1,
        "dominio": false,
        "meta": "1º Círculo · Ação · Acerto Automático",
        "texto": "Dispara 3 dardos de energia azulada que atingem automaticamente (sem rolagem de ataque) alvos a até 36m, causando 1d4 + 1 de dano de Força cada (3d4 + 3 total). Excelente para quebrar a concentração de magos inimigos."
      },
      {
        "nome": "Bafo de Dragão (Dragon's Breath · Dracônica)",
        "circulo": 2,
        "dominio": true,
        "meta": "2º Círculo · Ação Bônus · Sempre Preparada",
        "texto": "Você toca a si mesma ou a um aliado e infunde poder dracônico por 1 minuto (Concentração).<br>• Efeito: Enquanto durar, a criatura encantada pode usar a Ação dela para exalar um cone de 4, 5 metros de Gelo, Relâmpago, Vapor Ácido ou Plasma Azul, causando 3d6 de dano em todos na área(teste de Destreza CD 17 / 18 para metade)."
      },
      {
        "nome": "Alterar-se (Alter Self · Dracônica PHB'24)",
        "circulo": 2,
        "dominio": true,
        "meta": "2º Círculo · Ação · Sempre Preparada",
        "texto": "Adapta seu corpo dracônico por até 1 hora (Concentração): ganha respiração aquática e deslocamento de natação, muda completamente sua aparência física ou manifesta garras naturais mágicas (+1)."
      },
      {
        "nome": "Raios de Plasma Azul (Scorching Ray)",
        "circulo": 2,
        "dominio": false,
        "meta": "2º Círculo · Ação · 36m (Alvo Único)",
        "texto": "Dispara 3 feixes concentrados de Plasma Azul (+1 feixe por nível acima do 2º — até 6 feixes no 5º círculo!).<br>• Ataque e Dano: +11 para acertar em cada feixe(com Vantagem se Feitiçaria Inata estiver ativa), causando 2d6 de Plasma / Fogo cada + 5 no primeiro acerto(6d6 + 5 no 2º círculo, ou 12d6 + 5 no 5º círculo!)."
      },
      {
        "nome": "Passo Nebuloso (Misty Step)",
        "circulo": 2,
        "dominio": false,
        "meta": "2º Círculo · Ação Bônus · Teleporte 9m",
        "texto": "Você se dissolve em névoa oceânica e faíscas elétricas, teleportando-se até 9 metros para um espaço desocupado que possa ver. Ideal para sair de cercos sem provocar ataques de oportunidade."
      },
      {
        "nome": "Voo · Asas da Tempestade (Fly · Dracônica)",
        "circulo": 3,
        "dominio": true,
        "meta": "3º Círculo · Ação · Sempre Preparada",
        "texto": "Manifestação Dracônica: Ao conjurar esta magia em si mesma, asas dracônicas translúcidas feitas de vapor elétrico e plasma azul brotam de suas costas, concedendo deslocamento de voo de 18 metros (12 quadrados) por até 10 minutos (Concentração).<br>• Você também pode conjurar em um aliado(ou gastar espaço de 4º círculo para dar asas a você e a um aliado ao mesmo tempo!)."
      },
      {
        "nome": "Esfera de Plasma Azul (Fireball · Dracônica)",
        "circulo": 3,
        "dominio": true,
        "meta": "3º Círculo · Ação · 45m (Sempre Preparada)",
        "texto": "A explosão máxima do seu núcleo dracônico: uma esfera superaquecida de Plasma Azul detona em um raio de 6 metros, vaporizando o ar ao redor.<br>• Dano Devastador: Teste de Destreza(CD 17, ou CD 18 com Feitiçaria Inata) ou sofre 8d6 + 5(Afinidade Elemental) de dano de Plasma / Fogo(metade se passar).Ignora resistência elemental e trata 1s como 2s!"
      },
      {
        "nome": "Contramágica (Counterspell)",
        "circulo": 3,
        "dominio": false,
        "meta": "3º Círculo · Reação · 18m",
        "texto": "Quando uma criatura a até 18m tentar conjurar uma magia, use sua Reação para interrompê-la com um pulso psiônico-elétrico: o alvo faz teste de Constituição (CD 17/18) ou a magia falha."
      },
      {
        "nome": "Dissipar Magia (Dispel Magic)",
        "circulo": 3,
        "dominio": false,
        "meta": "3º Círculo · Ação · 36m",
        "texto": "Encerra qualquer magia de 3º círculo ou inferior em uma criatura, objeto ou efeito mágico (ou faz teste de Carisma +5 contra magias de 4º círculo ou superior)."
      },
      {
        "nome": "Tempestade Glacial (Ice Storm · Dracônica)",
        "circulo": 4,
        "dominio": true,
        "meta": "4º Círculo · Ação · 90m (Sempre Preparada)",
        "texto": "Granizo dracônico e água congelante esmagadora caem em um cilindro de 6m de raio por 12m de altura.<br>• Efeito: Teste de Destreza(CD 17 / 18) ou sofre 2d8 contundente + 4d6 de Frio(metade se passar), e toda a área se torna Terreno Difícil até o fim do seu próximo turno."
      },
      {
        "nome": "Esfera Aquática (Watery Sphere)",
        "circulo": 4,
        "dominio": false,
        "meta": "4º Círculo · Ação · 27m (Concentração)",
        "texto": "Conjura uma esfera gigante de água pressurizada de 3 metros de raio que engole e prende até 4 criaturas Médias (teste de Força CD 17/18 ou ficam Impedidas e flutuando dentro da esfera enquanto você a move pelo campo!)."
      },
      {
        "nome": "Invisibilidade Aprimorada (Greater Invisibility)",
        "circulo": 4,
        "dominio": false,
        "meta": "4º Círculo · Ação · 1 minuto (Concentração)",
        "texto": "Você (ou um aliado!) fica completamente Invisível por 1 minuto — e a invisibilidade não acaba quando o alvo ataca ou conjura magias! Garante Vantagem em todos os ataques e impõe desvantagem contra quem estiver invisível."
      },
      {
        "nome": "Cone de Frio (Cone of Cold · Dracônica)",
        "circulo": 5,
        "dominio": true,
        "meta": "5º Círculo · Ação · Cone de 18m (Sempre Preparada)",
        "texto": "Uma nevasca dracônica varre um cone gigantesco de 18 metros a partir das suas mãos.<br>• Dano: Teste de Constituição(CD 17 / 18) ou sofre 8d8 de dano de Frio(metade se passar). (Use Metamagia Transmutada por 1 ponto para transformar em uma rajada de Plasma Azul de 8d8 + 5, ignorando resistências!)."
      },
      {
        "nome": "Supernova de Plasma (Immolation)",
        "circulo": 5,
        "dominio": false,
        "meta": "5º Círculo · Ação · 27m (Alvo Único)",
        "texto": "Envolve um chefe em plasma azul contínuo: teste de Destreza (CD 17/18) ou sofre 8d6 + 5 de dano de Plasma/Fogo e continua queimando por 4d6 no fim de cada turno dele (Concentração, até 1 minuto). Se morrer por este plasma, é vaporizado instantaneamente."
      }
    ],
    "resumo": "Marque abaixo seus Espaços de Magia gastos (1º ao 5º Círculo). Use a aba de Usos para controlar seus 9 Pontos de Feitiçaria e sua Feitiçaria Inata.",
    "nomeCiclos": "Círculo",
    "nomeEspacos": "Espaços de Magia",
    "nomeRestantes": "Restantes",
    "nomeRegra": "Ver Combos de Plasma, Gelo e Metamagia",
    "filtroTodas": "Todas as Magias (22)",
    "filtroTruques": "Truques",
    "filtroSub": "Linhagem Dracônica",
    "filtros": {
      "1": "1º Círculo",
      "2": "2º Círculo",
      "3": "3º Círculo",
      "4": "4º Círculo",
      "5": "5º Círculo"
    },
    "niveis": [
      1,
      2,
      3,
      4,
      5
    ],
    "espacos": [
      4,
      3,
      3,
      3,
      1
    ],
    "regra": "Combos Principais da Dyll (Estética: Água, Gelo, Relâmpago e Plasma Azul):<br>• Combo 1 — Despertar da Tempestade(Turno 1): Use Ação Bônus para ativar Feitiçaria Inata(CD sobe para 18 e ganha Vantagem nos ataques mágicos) + Ação para conjurar Esfera de Plasma Azul(8d6 + 5) ou Voo(Asas da Tempestade).<br>• Combo 2 — Chuva de Plasma(Metamagia Acelerada): Conjure Esfera de Plasma Azul(8d6 + 5) na Ação + gaste 2 Pontos de Feitiçaria para usar Magia Acelerada e disparar uma Lança de Plasma Azul(+11 com Vantagem, 2d10 + 5) na Ação Bônus!<br>• Combo 3 — Derreter Chefe(Alvo Único): Com Feitiçaria Inata ativa, conjure Raios de Plasma Azul(Scorching Ray) no 5º Círculo(6 feixes de 2d6 + 5 com + 11 e Vantagem) + Lança de Plasma Acelerada(2d10 + 5) = média de 66, 5 de dano em 1 alvo!<br>• Combo 4 — Maremoto de Plasma: Use Magia Transmutada(1 Ponto) no Cone de Frio(8d8) para transformá - lo em 8d8 + 5 de Plasma Azul, ignorando resistências e tratando 1s como 2s!"
  },
  "equipamentos": [
    [
      "Equipamentos de Combate",
      [
        [
          "Item Mágico (Sintonizado)",
          [
            "Varinha do Mago de Guerra +2 (Rara · Sintonização)",
            "Descrição visual: Uma varinha esguia forjada em cristal marinho escuro e obsidiana planar com veios azul - elétricos que pulsam no ritmo do seu sangue dracônico.",
            "Efeito: Enquanto a empunha, você recebe um bônus de + 2 nas jogadas de ataque mágico(elevando seu acerto para + 11) e você ignora meia cobertura ao realizar um ataque mágico."
          ]
        ],
        [
          "Proteção Natural (Sem Armadura)",
          [
            "Escamas Dracônicas Azuladas (Resiliência Dracônica)",
            "Descrição visual: Placas sutis de escamas azul - cobalto sob a pele e vestes leves de viajante planar que não restringem os movimentos nem as asas.",
            "Passiva: Sua Classe de Armadura base é 10 + Mod.Des(3) + Mod.Car(5) = 18(sobe para 23 com Escudo Arcano).",
          ]
        ],
        [
          "Armas Secundárias",
          [
            "Adaga Planar (Comum)",
            "Acerto: +7 | Dano: 1d4 + 3 perfurante(ideal para descarregar o bônus elemental de Absorver Elementos se um inimigo colar em você)."
          ]
        ]
      ]
    ],
    [
      "Inventário e Itens Utilitários",
      [
        [
          "Mochila de Exploradora",
          [
            "Poções de Cura - 3 unidades (Ação Bônus para beber, recupera 2d4 + 2 PV)",
            "Diário codificado em Gith com anotações sobre os experimentos do Cérebro Ancião",
            "Manto escuro com capuz (oculta as escamas azuladas e o brilho elétrico dos olhos em cidades)",
            "Corda de seda (15 m), pederneira, saco de dormir e rações de viagem"
          ]
        ]
      ]
    ]
  ],
  "dinheiro": 25,
  "cidade": "Onur",
  "combate": {
    "ca": 18,
    "prof": 4,
    "iniciativa": 3,
    "deslocamento": "9 m",
    "cd": 17,
    "bonusDano": 5,
    "ataques": [
      {
        "nome": "Lança de Plasma",
        "bonus": 11,
        "icone": "⚡"
      },
      {
        "nome": "Orbe Cromática",
        "bonus": 11,
        "icone": "💧"
      },
      {
        "nome": "Raios de Plasma",
        "bonus": 11,
        "icone": "☄️"
      }
    ],
    "comoFunciona": "C.A: 10 + Mod. Des (3) + Mod. Car (5, Resiliência Dracônica) = 18 (sobe para 23 com Escudo Arcano).<br><b>Iniciativa:</b> Mod.Des(3).<br><b>Ataque Mágico:</b> Prof(4) + Mod.Car(5) + Varinha(+2) = + 11(ignora meia cobertura; tem Vantagem durante Feitiçaria Inata). <br><b>• C.D.das Magias:</b> 8 + Prof(4) + Mod.Car(5) = 17(sobe para 18 durante Feitiçaria Inata). <br><b>• Deslocamento Aéreo:</b> Ao conjurar Voo, manifesta asas de vapor elétrico e plasma azul com 18m(12 quadrados) de voo."
  }
};
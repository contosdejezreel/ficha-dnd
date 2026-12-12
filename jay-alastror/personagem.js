// Edite os valores abaixo e salve. Guia completo de campos: README.md
// Cuidado: mantenha aspas, vírgulas e colchetes. O Descanso/estado do jogo (PV, espaços, anotações) fica salvo no aparelho do jogador.
window.PERSONAGEM = {
  "id": "Jay",
  "nome": "Jay Alastror",
  "titulo": "Jay Alastror",
  "raca": "Humano (Variante Planar)",
  "classe": "Artífice",
  "subclasse": "Armeiro (Armorer)",
  "nivel": 9,
  "xp": {
    "atual": 0,
    "proximo": 16000
  },
  "imagens": ["img/jay-alastror.png"],
  "pv": {
    "max": 81,
    "nota": "Máximo por nível: 9 × (8 + 1 Con)"
  },
  "mensagemResistir": "Minha alma já atravessou a morte, o Mar Astral e as ruínas de Onur... Esta armadura não vai ceder antes de eu ativar o dispositivo!",
  "antecedente": {
    "nome": "Artesão de Guilda / Pesquisador Arcanov",
    "texto": "Criado nos laboratórios de Onur por seu pai, Arkantos, e treinado na arte da forja mágica por seu mentor Zayfovias, você domina a fusão entre engenharia arcana, tecnologia Arcanov e magia extraplanar.",
    "atributos": "+2 Int · +1 Des"
  },
  "idiomas": "Você pode falar, ler e escrever: Comum • Gith • Dracônico • Infernal",
  "tracosRaciais": [
    [
      "Versatilidade Humana",
      "Graças à sua adaptabilidade e treinamento intensivo entre planos, você possui proficiência em uma perícia extra à sua escolha (<b>Percepção</b>) e inicia com um talento adicional de origem."
    ],
    [
      "Centelha Sobrenatural (Pacto de Orsov)",
      "Ressuscitado ainda bebê por meio de um pacto sombrio selado por seu pai, você possui <b>Resistência a dano Necrótico</b> e uma reserva vital capaz de canalizar energia extraplanar através de sua forja."
    ],
    [
      "Velocidade",
      "Sua velocidade base de caminhada é de <b>9m</b> (6 quadrados no grid), subindo para <b>10,5m</b> no modo Infiltrador."
    ]
  ],
  "historiaTitulo": "O Quinto Fragmento de Alastror",
  "historia": [
    "O Contrato de Orsov e o Experimento:",
    "Eu morri antes mesmo de dar meus primeiros passos — e foi a obsessão do meu pai, Arkantos, que me arrancou do túmulo. Para me trazer de volta à vida, ele selou um pacto sombrio com Orsov, um demônio dos desejos. Cresci nos laboratórios de Onur não como um filho, mas como uma bateria viva de energia sobrenatural. Arkantos tentou clonar minha essência, mas almas humanas comuns não se multiplicam; frustrado, abandonou os testes e partiu em uma viagem extraplanar ao lado de figuras sombrias, descartando-me como uma falha.",
    "A Caçada aos Meus Reflexos e o Mestre Zayfovias:",
    "Por anos, achei que minhas memórias fragmentadas eram apenas pesadelos — até o dia em que vi meu próprio rosto tentando me matar. Quando sobrevivi e tirei a vida daquela cópia, as lembranças dele fluíram direto para a minha mente. Ali entendi a verdade: a alma de Alastror foi fragmentada entre os clones, e cada um que cai devolve uma parte de quem eu sou. Mergulhei nos arquivos da Arcanov, a tecnologia fundada pelo meu pai, e saí caçando minhas outras metades. Minha busca me levou até outro continente, onde conheci Zayfovias, um dos antigos cientistas que conheciam o paradeiro dos clones. Zay tornou-se meu tutor e amigo, ensinando-me a fundir magia através da forja e revelando seu maior projeto: uma máquina capaz de cruzar o Mar Astral e navegar pelas eras. Fui sua primeira cobaia — e em um teste instável, fui arremessado para um futuro mergulhado em um Eclipse eterno, onde demônios e horrores cósmicos caminhavam sobre a terra, antes de ser puxado de volta.",
    "A Perda, a Armadura e as Ruínas de Onur:",
    "Quando retornei da fenda temporal, encontrei Zayfovias brutalmente assassinado, sem qualquer rastro de quem tirou sua vida. Sozinho, continuei seus estudos, atravessei o véu até o Mar Suspenso — onde sobrevivi por meses lutando contra criaturas psíquicas — e retornei sabendo que a máquina precisava de um núcleo muito mais poderoso. Retomei a caçada pelos últimos clones para recuperar minhas memórias completas. Os registros de Zay apontavam para Onur, mas quando me aproximei da cidadela, testemunhei um meteoro rasgar o céu e reduzir tudo a cinzas — vendo apenas uma aeronave misteriosa escapar dos destroços. Rastreando aquela nave durante os meses sombrios que se seguiram, enfrentei o último clone de Alastror, um ser deformado por implantes mecânicos. A vitória quase me custou a vida, mas absorvi as últimas respostas de que precisava. Forjando para mim uma armadura feita com os destroços daquela aeronave infundidos com tecnologia Arcanov, hoje sei exatamente o que fazer: nas ruínas de uma fábrica em Onur, Arkantos escondeu o dispositivo capaz de fazer a máquina do tempo funcionar.",
    "Resumo da Jornada:<br>• Ressuscitado por seu pai (Arkantos) via pacto com Orsov e descartado após experimentos de clonagem.<br>• Recuperou suas memórias ao derrotar os clones de Alastror e aprendeu a forja planar e viagem temporal com Zayfovias.<br>• Forjou sua Armadura Arcana com destroços de uma aeronave e tecnologia Arcanov; busca o núcleo temporal oculto nas ruínas de Onur."
  ],
  "personalidade": [
    [
      "Recurso: Mente de Engenheiro Planar",
      "“Você compreende o funcionamento de máquinas arcanas, dispositivos dimensionais e tecnologias antigas como a Arcanov, conseguindo identificar falhas estruturais e operar mecanismos complexos.”"
    ],
    [
      "Como ele é",
      "“Pragmático, obstinado e marcado por memórias fragmentadas de várias vidas. Jay fala com a segurança de quem já viu o fim dos tempos e sobreviveu ao Mar Suspenso. Apesar de carregar uma origem sombria, usa seu intelecto e sua forja como ferramentas precisas para consertar a linha temporal.”"
    ],
    [
      "Hábito · Calibragem Constante",
      "Sempre que está pensando ou avaliando um perigo, ajusta as placas de energia da manopla ou verifica os mostradores arcanos embutidos no antebraço da armadura.”"
    ],
    [
      "Ideal · Controle Sobre o Destino",
      "“Não importa o pacto que me trouxe de volta ou quem tentou fragmentar minha alma; sou eu quem decide o futuro que vamos construir.”"
    ],
    [
      "Defeito · Obsessão pela Máquina do Tempo",
      "“Coloca a recuperação do dispositivo de Arkantos e o ajuste da máquina temporal acima de quase tudo, podendo arriscar-se demais quando sente que está perto de uma resposta.”"
    ],
    [
      "Lema",
      "“Se o tempo foi quebrado, eu mesmo vou forjar a chave para consertá-lo.”"
    ]
  ],
  "atributos": [
    {
      "sigla": "FOR",
      "nome": "Força",
      "valor": 10,
      "mod": 0,
      "sg": 0,
      "sgProf": false,
      "desc": "Potência física (sua Armadura Arcana ignora requisitos de Força).",
      "pericias": [
        {
          "nome": "Atletismo",
          "bonus": 0,
          "desc": "Escalar, pular e nadar."
        }
      ]
    },
    {
      "sigla": "DES",
      "nome": "Destreza",
      "valor": 14,
      "mod": 2,
      "sg": 2,
      "sgProf": false,
      "desc": "Agilidade, reflexos e precisão no modo Infiltrador.",
      "pericias": [
        {
          "nome": "Acrobacias",
          "bonus": 2,
          "desc": "Manter-se em pé ou fazer acrobacias."
        },
        {
          "nome": "Furtividade",
          "bonus": 6,
          "desc": "Mover-se sem ser notado (com Vantagem no modo Infiltrador)."
        },
        {
          "nome": "Prestidigitação",
          "bonus": 2,
          "desc": "Manipular mecanismos delicados."
        }
      ]
    },
    {
      "sigla": "CON",
      "nome": "Constituição",
      "valor": 13,
      "mod": 1,
      "sg": 5,
      "sgProf": true,
      "desc": "Vigor físico e testes de Concentração (com proficiência).",
      "pericias": []
    },
    {
      "sigla": "INT",
      "nome": "Inteligência",
      "valor": 20,
      "mod": 5,
      "sg": 9,
      "sgProf": true,
      "desc": "Intelecto genial: define o ataque, dano e CD de todas as suas armas e magias.",
      "pericias": [
        {
          "nome": "Arcanismo",
          "bonus": 9,
          "desc": "Tecnologia Arcanov, dispositivos planares e magias."
        },
        {
          "nome": "História",
          "bonus": 9,
          "desc": "Registros antigos, eras e linhagens."
        },
        {
          "nome": "Investigação",
          "bonus": 9,
          "desc": "Analisar destroços, pistas e armadilhas."
        },
        {
          "nome": "Natureza",
          "bonus": 5,
          "desc": "Fenômenos naturais e anomalias."
        },
        {
          "nome": "Religião",
          "bonus": 5,
          "desc": "Entidades extraplanares e pactos."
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
      "desc": "Percepção e atenção ao ambiente.",
      "pericias": [
        {
          "nome": "Intuição",
          "bonus": 5,
          "desc": "Perceber intenções ocultas."
        },
        {
          "nome": "Lidar com Animais",
          "bonus": 1,
          "desc": "Lidar com criaturas."
        },
        {
          "nome": "Medicina",
          "bonus": 1,
          "desc": "Estabilizar feridos e analisar anatomia."
        },
        {
          "nome": "Percepção",
          "bonus": 5,
          "desc": "Notar emboscadas e detalhes ocultos."
        },
        {
          "nome": "Sobrevivência",
          "bonus": 1,
          "desc": "Rastros e navegação."
        }
      ]
    },
    {
      "sigla": "CAR",
      "nome": "Carisma",
      "valor": 10,
      "mod": 0,
      "sg": 0,
      "sgProf": false,
      "desc": "Presença e negociação.",
      "pericias": [
        {
          "nome": "Atuação",
          "bonus": 0,
          "desc": "Expressão."
        },
        {
          "nome": "Enganação",
          "bonus": 0,
          "desc": "Ocultar informações."
        },
        {
          "nome": "Intimidação",
          "bonus": 0,
          "desc": "Impor respeito."
        },
        {
          "nome": "Persuasão",
          "bonus": 4,
          "desc": "Argumentar com lógica e convicção."
        }
      ]
    }
  ],
  "talentos": [
    [
      "Talento · Origem (Humano)",
      [
        [
          "Conjurador Bélico (War Caster)",
          "Você treinou para conjurar magias no meio do combate cerrado:<br>• Foco Blindado: Você tem Vantagem em testes de resistência de Constituição para manter a Concentração em magias ao sofrer dano;<br>• Componentes Somáticos: Pode realizar gestos mágicos mesmo com as mãos ocupadas empunhando armas ou escudo;<br>• Reação Arcana: Quando um inimigo provocar um Ataque de Oportunidade seu, você pode usar sua Reação para lançar uma magia de 1 ação contra ele (como Raio de Fogo ou Toque Chocante)."
        ]
      ]
    ],
    [
      "Talento · Nível 4 e 8",
      [
        [
          "Incremento no Valor de Habilidade (+4 Inteligência Total)",
          "Seu domínio sobre os estudos de Zayfovias e a tecnologia Arcanov elevou sua Inteligência ao máximo (20), maximizando o ataque e o dano das armas da armadura, a CD das magias (17) e os usos de Lampejo de Gênio (5x/dia)."
        ]
      ]
    ]
  ],
  "habilidadesClasse": [
    [
      "Artífice · Nível 1 e 2",
      [
        [
          "Ajuste Mágico & Infundir Itens (6 Conhecidas · 3 Ativas)",
          "Você canaliza magia através da forja Arcanov, mantendo 3 itens infundidos ativos simultaneamente (trocáveis após Descanso Longo):<br>• 1. Defesa Aprimorada (+2 CA): Infundida na sua Armadura de Placas Arcanov (elevando a CA base de 18 para 20);<br>• 2. Arma Aprimorada (+2 Ataque/Dano): Infundida no seu Lançador de Relâmpagos ou Manoplas Trovejantes (elevando o acerto para +11!);<br>• 3. Mente Afiada (Mind Sharpener): Infundida no manto/elmo da armadura — possui 4 cargas; se você falhar em um teste de Concentração, gasta 1 carga como Reação para passar automaticamente!"
        ]
      ]
    ],
    [
      "Artífice · Nível 3 · Armeiro (Armorer)",
      [
        [
          "Armadura Arcana (Tecnologia Aeronave + Arcanov)",
          "Sua armadura pesada não tem requisito de Força, funciona como seu foco de conjuração, não pode ser removida contra sua vontade e permite alternar entre dois modos de combate após cada Descanso Curto ou Longo:<br>• Modo Infiltrador (Padrão de Ataque/Furtividade): Seu deslocamento sobe para 10,5m, você ganha Vantagem em testes de Furtividade e ativa o Lançador de Relâmpagos no peito/manopla (+11 para acertar, alcance 27m/90m, causa 1d6 + 7 Elétrico — e 1x por turno causa +1d6 Elétrico adicional);<br>• Modo Guardião (Linha de Frente/Tanque): Suas Manoplas Trovejantes atacam usando Inteligência (+11 para acertar, 1d8 + 7 Trovejante e impõem Desvantagem ao inimigo se ele tentar atacar outra pessoa), e você pode usar a Ação Bônus (4x/dia) para ativar o Campo Defensivo, ganhando 9 PV temporários."
        ]
      ]
    ],
    [
      "Artífice · Nível 5, 6 e 7",
      [
        [
          "Ataque Extra & Especialização em Ferramentas",
          "• Ataque Extra (Nível 5): Você ataca duas vezes sempre que usa a Ação de Ataque com as armas da sua Armadura Arcana;<br>• Especialização em Ferramentas (Nível 6): Você dobra seu bônus de proficiência (+8) em qualquer teste usando ferramentas (como Ferramentas de Ladrão para abrir fechaduras ou Ferramentas de Ferreiro/Funileiro)."
        ],
        [
          "Lampejo de Gênio (Flash of Genius · Nível 7)",
          "Você possui 5 usos por Descanso Longo. Quando você ou um aliado a até 9 metros fizer um teste de habilidade ou teste de resistência, você pode usar sua Reação para somar seu modificador de Inteligência (+5) na rolagem!"
        ]
      ]
    ],
    [
      "Artífice · Nível 9 · Armeiro",
      [
        [
          "Modificações de Armadura (Armor Modifications)",
          "Sua Armadura Arcana conta como peças separadas (Peitoral, Botas, Elmo e Arma Especial), permitindo aplicar +2 infusões extras exclusivas na armadura (elevando seu total de itens infundidos ativos para 5!).<br>• 4. Botas da Velocidade / Salto (Boots of Winding Path): Como Ação Bônus, você pode se teleportar até 4,5 metros para um espaço desocupado onde esteve neste turno (perfeito para recuar sem ataque de oportunidade);<br>• 5. Elmo da Consciência (Helm of Awareness): Você ganha Vantagem na Iniciativa e não pode ser pego de surpresa enquanto estiver consciente."
        ]
      ]
    ]
  ],
  "usos": [
    {
      "id": "lam",
      "nome": "Lampejo de Gênio (+5)",
      "max": 5,
      "curto": false
    },
    {
      "id": "cmp",
      "nome": "Campo Defensivo (9 PV Temp)",
      "max": 4,
      "curto": false
    },
    {
      "id": "mnt",
      "nome": "Mente Afiada (Concentração)",
      "max": 4,
      "curto": false
    }
  ],
  "magias": {
    "lista": [
      {
        "nome": "Combo 1 · Barragem Elétrica (Modo Infiltrador · 2 Disparos)",
        "circulo": 0,
        "dominio": false,
        "meta": "Ação de Ataque · Lançador de Relâmpagos +2",
        "texto": "O ataque principal da sua armadura Arcanov à distância (alcance 27m / 90m):<br>• Execução: Dispara 2 raios concentrados na mesma Ação (+11 para acertar usando Inteligência).<br>• Dano Total: 1d6 + 7 Elétrico no primeiro acerto + 1d6 Elétrico extra (1x/turno do Lançador) + 1d6 + 7 Elétrico no segundo acerto = 3d6 + 14 de dano Elétrico puro (média de 24,5 de dano por turno sem gastar nenhum espaço de magia!), mantendo sua Ação Bônus livre para teleportar 4,5m com as Botas Arcanov!"
      },
      {
        "nome": "Combo 2 · Protocolo Guardião (Linha de Frente + Escudo)",
        "circulo": 0,
        "dominio": false,
        "meta": "Tanque Arcano · CA 22 (27 com Escudo Arcano)",
        "texto": "Quando precisar segurar a linha de frente no modo Guardião:<br>• Empunhando o Escudo Infundido junto com sua Armadura de Placas Arcanov +2, sua CA base sobe para 22.<br>• Use sua Ação para dar 2 socos com as Manoplas Trovejantes (+11 para acertar, 1d8 + 7 Trovejante cada — impondo Desvantagem no inimigo se ele tentar bater nos seus aliados) + Ação Bônus para ativar Campo Defensivo (+9 PV temporários)."
      },
      {
        "nome": "Raio de Fogo & Consertar (Truques)",
        "circulo": 0,
        "dominio": false,
        "meta": "Truques · Ação",
        "texto": "• Raio de Fogo (Fire Bolt): Dispara um projétil térmico (+9 para acertar, 2d10 de Fogo, alcance 36m).<br>• Consertar (Mending): Repara instantaneamente quebras, engrenagens, selos ou rasgos em objetos e mecanismos."
      },
      {
        "nome": "Mísseis Mágicos & Onda Trovejante (Armeiro)",
        "circulo": 1,
        "dominio": true,
        "meta": "1º Círculo · Sempre Preparadas (Armeiro)",
        "texto": "• Mísseis Mágicos (Magic Missile): Dispara 3 dardos arcanos de acerto automático (3d4 + 3 de Força) para quebrar concentração inimiga.<br>• Onda Trovejante (Thunderwave): Libera um pulso sônico de 4,5m da armadura (Constituição CD 17 ou sofre 2d8 Trovejante e é empurrado 3m para longe)."
      },
      {
        "nome": "Escudo Arcano & Absorver Elementos",
        "circulo": 1,
        "dominio": false,
        "meta": "1º Círculo · Reação (Defesa Absoluta)",
        "texto": "• Escudo Arcano (Shield · Reação): Projeta uma barreira de energia Arcanov, dando +5 na CA (elevando sua CA para 25 ou 27!) até o início do próximo turno.<br>• Absorver Elementos (Reação): Ganha Resistência a dano elemental (Fogo, Frio, Elétrico, Ácido ou Trovejante) e soma +1d6 elemental no próximo ataque."
      },
      {
        "nome": "Curar Ferimentos & Passos Largos",
        "circulo": 1,
        "dominio": false,
        "meta": "1º Círculo · Suporte e Mobilidade",
        "texto": "• Curar Ferimentos (Ação): Restaura 1d8 + 5 (Inteligência) PV ao tocar um aliado.<br>• Passos Largos (Longstrider): Aumenta o deslocamento de uma criatura em +3 metros por 1 hora (sem concentração)."
      },
      {
        "nome": "Reflexos & Estilhaçar (Armeiro)",
        "circulo": 2,
        "dominio": true,
        "meta": "2º Círculo · Sempre Preparadas (Armeiro)",
        "texto": "• Reflexos (Mirror Image): Cria 3 cópias holográficas suas ao redor, desviando ataques diretos por 1 minuto (sem concentração!).<br>• Estilhaçar (Shatter): Detona uma onda de choque sônica de 3m de raio a até 18m (Constituição CD 17 ou sofre 3d8 Trovejante)."
      },
      {
        "nome": "Teia & Invisibilidade",
        "circulo": 2,
        "dominio": false,
        "meta": "2º Círculo · Controle e Furtividade",
        "texto": "• Teia (Web): Dispara cabos e filamentos arcanos em um cubo de 6m, prendendo grupos inteiros de inimigos (Destreza CD 17 ou ficam Impedidos).<br>• Invisibilidade: Torna você ou um aliado invisível por até 1 hora (Concentração)."
      },
      {
        "nome": "Relâmpago & Padrão Hipnótico (Armeiro)",
        "circulo": 3,
        "dominio": true,
        "meta": "3º Círculo · Sempre Preparadas (Armeiro)",
        "texto": "• Relâmpago (Lightning Bolt): Sobrecarrega o núcleo da armadura e dispara um raio de 30 metros de comprimento, causando 8d6 de dano Elétrico em todos na linha (Destreza CD 17 para metade).<br>• Padrão Hipnótico: Projeta um prisma de luz planar em um cubo de 9m; inimigos falham em Sabedoria (CD 17) e ficam Incapacitados e Paralisados por 1 minuto."
      },
      {
        "nome": "Velocidade (Haste) & Revivificar",
        "circulo": 3,
        "dominio": false,
        "meta": "3º Círculo · Sobrecarga Temporal / Salvamento",
        "texto": "• Velocidade (Haste · Concentração): Acelera o fluxo temporal ao redor de você ou de um aliado por 1 minuto: dobra o deslocamento, concede +2 na CA, Vantagem em testes de Destreza e +1 Ação Extra por turno (permitindo 3 disparos do Lançador de Relâmpagos = 4d6 + 21 de dano por turno!).<br>• Revivificar (Ação): Usa uma descarga desfibriladora da armadura para trazer de volta à vida um aliado morto há menos de 1 minuto."
      }
    ],
    "resumo": "Marque abaixo seus Espaços de Magia gastos (1º, 2º e 3º Círculos). Use a aba de Usos para controlar seu Lampejo de Gênio (5x) e Mente Afiada (4x).",
    "nomeCiclos": "Círculo",
    "nomeEspacos": "Espaços de Magia",
    "nomeRestantes": "Restantes",
    "nomeRegra": "Ver Regras das Infusões e Modos da Armadura",
    "filtroTodas": "Todas as Magias & Combos",
    "filtroTruques": "Combos & Truques",
    "filtroSub": "Armeiro (Sempre Prep.)",
    "filtros": {
      "1": "1º Círculo",
      "2": "2º Círculo",
      "3": "3º Círculo"
    },
    "niveis": [
      1,
      2,
      3
    ],
    "espacos": [
      4,
      3,
      2
    ],
    "regra": "Tecnologia Arcanov & Aeronave (Modos da Armadura): <br> • Modo Infiltrador (Padrão): Deslocamento 10,5m, Vantagem em Furtividade e Lançador de Relâmpagos (+11, 1d6+7 Elétrico + 1d6 extra).<br>• Modo Guardião (Tanque): Manoplas Trovejantes (+11, 1d8+7 Trovejante) + Escudo (CA 22) + Campo Defensivo (9 PV Temp).",
  },
  "equipamentos": [
    [
      "Equipamentos de Combate",
      [
        [
          "Armadura Infundida (Núcleo do Personagem)",
          [
            "Armadura Arcana de Placas · Tecnologia Aeronave + Arcanov (Infusão +2 CA) • Descrição visual: Armadura articulada forjada com ligas metálicas da aeronave misteriosa e circuitos arcanos azulados da tecnologia Arcanov, sem penalidade de Força.",
            "Efeito: Concede CA 18 + 2 (Infusão) = 20 (sobe para 22 se empunhar o escudo no modo Guardião) e abriga o Lançador de Relâmpagos +2 (ou Manoplas Trovejantes +2) usando Inteligência (+11 para acertar).",
            "Elmo da Consciência & Mente Afiada (Peças Infundidas) • Concede Vantagem na Iniciativa, imunidade a surpresa e 4 cargas para passar automaticamente em testes de Concentração.",
            "Botas do Caminho Sinuoso (Peça Infundida) • Permite usar a Ação Bônus para teleportar 4,5 metros para uma posição ocupada anteriormente no turno."
          ]
        ],
        [
          "Item Mágico Complementar",
          [
            "Anel de Proteção (Raro · Sintonizado) • Um anel rúnico resgatado dos arquivos de Zayfovias que concede +1 na Classe de Armadura (elevando sua CA base para 21, ou 23 com escudo) e +1 em todos os testes de resistência."
          ]
        ],
        [
          "Escudo e Armas Secundárias",
          [
            "Escudo Retrátil Arcanov (+2 CA) • Usado no modo Guardião para elevar a CA total para 23 (28 com Escudo Arcano).",
            "Adaga de Forja Planar • Acerto: +6 | Dano: 1d4 + 2 perfurante."
          ]
        ]
      ]
    ],
    [
      "Inventário e Itens Utilitários",
      [
        [
          "Kit de Engenharia Arcanov",
          [
            "Ferramentas de Ferreiro, Funileiro e Ladrão (bônus dobrado de +8 pela Especialização)",
            "Projetos e esquemas da Máquina do Tempo de Zayfovias e plantas das fábricas de Onur",
            "Poções de Cura - 2 unidades (Ação Bônus para beber, recupera 2d4 + 2 PV)",
            "Corda de seda (15 m), lanterna encapuzada, pederneira e rações de viagem"
          ]
        ]
      ]
    ]
  ],
  "dinheiro": 40,
  "cidade": "Onur",
  "combate": {
    "ca": 21,
    "prof": 4,
    "iniciativa": 2,
    "deslocamento": "10.5 m",
    "cd": 17,
    "bonusDano": 7,
    "ataques": [
      {
        "nome": "Lançador Relâmpago +2",
        "bonus": 11,
        "icone": "⚡"
      },
      {
        "nome": "Manopla Trovejante +2",
        "bonus": 11,
        "icone": "🥊"
      },
      {
        "nome": "Raio de Fogo",
        "bonus": 9,
        "icone": "🔥"
      }
    ],
    "comoFunciona": "C.A: Placas Arcanov (18) + Infusão (+2) + Anel de Proteção (+1) = 21 (sobe para 23 com Escudo e 28 com Escudo Arcano).<br>Iniciativa: Mod. Des (2) + Vantagem pelo Elmo da Consciência.<br>Ataque (Armadura): Prof (4) + Mod. Int (5) + Infusão (+2) = +11.<br>• Dano Infiltrador: 1d6 + 7 Elétrico (+1d6 Elétrico 1x/turno).<br>Magia: Prof (4) + Mod. Int (5) = +9 | C.D: 8 + 4 + 5 = 17."
  }
};
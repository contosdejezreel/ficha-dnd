// Edite os valores abaixo e salve. Guia completo de campos: README.md
// Cuidado: mantenha aspas, vírgulas e colchetes. O Descanso/estado do jogo (PV, espaços, anotações) fica salvo no aparelho do jogador.
window.PERSONAGEM = {
  "id": "Zahir",
  "nome": "Zahir",
  "titulo": "Zahir",
  "raca": "Changeling (Duplicante)",
  "classe": "Ladino",
  "subclasse": "da Lâmina da Alma",
  "nivel": 9,
  "xp": {
    "atual": 0,
    "proximo": 16000
  },
  "imagens": ["img/zahir.png"],
  "pv": {
    "max": 90,
    "nota": "Por nível: 1d8 + MOD Con (2)"
  },
  "mensagemResistir": "A corda no pescoço é só teatro para distrair o rebanho... Meu pelotão não caiu em vão, e eu não morro antes de derrubar cada peça desse tabuleiro!",
  "antecedente": {
    "nome": "Criminoso / Conspiracionista",
    "texto": "Sobrevivente do massacre do Mar Suspenso, você infiltrou as entranhas políticas e subterrâneas do Plano Material para expor e eliminar os financiadores dos experimentos com sua espécie — culminando no assassinato do próprio Rei de Noaria.",
    "atributos": "+2 Des · +1 Car"
  },
  "idiomas": "Você pode falar, ler e escrever: Comum • Gith • Subcomum • Dialeto Subterrâneo • Gíria de Ladrão",
  "tracosRaciais": [
    [
      "Metamorfo (Changeling)",
      "Como uma <b>Ação</b>, você pode alterar sua aparência e sua voz à vontade. Você determina os detalhes específicos da mudança, incluindo coloração, comprimento do cabelo, sexo, altura e peso (entre tamanho <b>Pequeno</b> e <b>Médio</b>), podendo assumir a aparência de qualquer humanoide que já tenha visto."
    ],
    [
      "Instintos de Duplicante",
      "Graças à sua natureza adaptável, você possui proficiência em duas perícias sociais/mentais extras à sua escolha (<b>Enganação</b> e <b>Intuição</b>)."
    ],
    [
      "Velocidade",
      "Sua velocidade base de caminhada é de <b>9m</b> (6 quadrados no grid)."
    ]
  ],
  "historiaTitulo": "O Último Espectro do Mar Suspenso",
  "historia": [
    "O Massacre no Mar Suspenso:",
    "Eu vi o céu do Mar Suspenso sangrar. Ainda jovem, considerado um prodígio entre os Duplicantes, liderei meu pelotão contra a invasão dos Devoradores de Mentes e a mente colmeia do Cérebro Ancião. Lutamos até o último suspiro, mas fui o único a ficar de pé entre os escombros da minha terra. Rastreando o eco psíquico dos meus algozes, cruzei o véu até o Plano Material — e descobri que o massacre do meu povo era apenas a ponta de uma conspiração muito maior. Nos porões deste mundo, encontrei clones grotescos forjados com o sangue da minha própria espécie, criados por Vasti com o apoio de Hamã. Nas câmaras de contenção, aprendi a ler os selos da língua maldita dos Devoradores: os espécimes valiosos recebiam a marca 'Askela' — Herança, destinados a perpetuar o poder deles —, enquanto os espécimes considerados defeituosos ou fadados ao fracasso levavam apenas o selo 'Dyll' — Fracassada. Tentei resgatar Askela daquele inferno, e ali jurei que desmascararia cada peça desse tabuleiro.",
    "A Teia dos Três e a Queda de Onur:",
    "Descobri que três nomes financiavam os experimentos em troca de terras concedidas pela coroa de Noaria: Hamã, Vasti e Arcantos. Enquanto Vasti erguia sua fortaleza colossal em Evenwood e Arcantos se aliava a Karkarrask para abrir portais para dimensões sombrias — libertando os Corrompidos e construindo uma base na própria Lurah —, eu passei a caçá-los nas sombras. Ao lado de Jeziel e de um aliado enigmático chamado Einar, eliminei Hamã pela raiz. Mas quando localizei uma arma secreta de Arcantos, fui capturado pelo maior cão de caça de Karkarrask. Sobrevivi a três dias brutais de tortura antes de escapar e correr para Onur, onde ficava a principal base terrestre de Arcantos. Cheguei tarde demais: Onur já havia sido reduzida a cinzas pela queda da Estrela, e logo o Sol se apagou nos Ciclos do Eclipse.",
    "O Regicídio e o Cadafalso:",
    "Na penumbra sem fim do Eclipse, mergulhei em registros proibidos e verdades ocultas. Descobri que Einar era, na verdade, um viajante do tempo, e desvendei o segredo mais sombrio por trás de Vasti: ela própria é um experimento de sucesso dos Devoradores de Mentes — uma candidata formidável para tomar o trono de Noaria. No topo dessa teia, encontrei o humano que havia descoberto e distribuído poderes ocultos e espelhos dimensionais para todos os poderosos: Ébano, o Rei de Noaria. Quando percebi que o mesmo soldado de Karkarrask havia decifrado meus padrões e estava no meu encalço, agi sem hesitar e o eliminei nas sombras. Em seguida, infiltrei-me no palácio de Noaria e cravei minha lâmina no peito do Rei Ébano. A fuga foi impossível. Agora, acorrentado e caminhando rumo à execução em praça pública para servir de espetáculo ao povo, não sinto remorso nem medo. Eles acham que a forca vai calar a verdade e entregar a coroa de bandeja... será a... merda! Acho que deveria ter matado mais uma pessoa antes do meu fim.",
    "Resumo da Jornada",
    "• Último Duplicante de seu pelotão no Mar Suspenso; decifrou os selos Askela (Herança) e Dyll (Fracassada) nos laboratórios.",
    "• Ao lado de Einar e Jeziel, eliminou Hamã; sobreviveu à tortura de Karkarrask e viu Onur cair.",
    "• Descobriu que Einar viaja no tempo e que Vasti é um experimento perfeito; matou o Rei Ébano de Noaria e aguarda a execução."
  ],
  "personalidade": [
    [
      "Recurso: Rede de Contatos e Cifras",
      "“Você conhece os códigos ocultos do submundo, rotas de contrabando e sinais secretos usados por informantes e rebeldes, sabendo exatamente onde encontrar murmúrios proibidos e falsificadores.”"
    ],
    [
      "Como ele é",
      "“Frio, paranoico e implacável. Como um prodígio forjado na guerra e na espionagem, Zahir analisa cada sala buscando rotas de fuga, pontos cegos e mentiras escondidas nas palavras alheias. Não acredita em coincidências — para ele, todo evento no mundo faz parte de uma engrenagem oculta.”"
    ],
    [
      "Hábito · Leitura de Padrões",
      "Observa silenciosamente os gestos e olhares das pessoas ao redor antes de falar, frequentemente mudando sutilmente a postura ou o timbre de voz para testar quem está realmente prestando atenção.”"
    ],
    [
      "Ideal · Verdade Acima da Coroa",
      "“Tronos e governos existem para cegar a massa; a única justiça verdadeira é arrancar a máscara dos monstros que puxam os fios nas sombras.”"
    ],
    [
      "Defeito · Obsessão Conspiracionista",
      "“Desconfia até mesmo de aliados bem-intencionados e tende a agir sozinho para eliminar alvos perigosos sem avisar o grupo antes, assumindo riscos mortais por conta própria.”"
    ],
    [
      "Lema",
      "“Eles acham que controlam o tabuleiro... até sentirem a lâmina que não deixa rastro.”"
    ]
  ],
  "atributos": [
    {
      "sigla": "FOR",
      "nome": "Força",
      "valor": 8,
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
      "valor": 20,
      "mod": 5,
      "sg": 9,
      "sgProf": true,
      "desc": "Agilidade, furtividade, reflexos e precisão mortal.",
      "pericias": [
        {
          "nome": "Acrobacias",
          "bonus": 9,
          "desc": "Manter-se em pé, escapar de agarrões ou acrobacias."
        },
        {
          "nome": "Furtividade",
          "bonus": 13,
          "desc": "Mover-se como um fantasma (Especialização + Vantagem pela Capa)."
        },
        {
          "nome": "Prestidigitação",
          "bonus": 9,
          "desc": "Furtar chaves, plantar objetos, abrir fechaduras."
        }
      ]
    },
    {
      "sigla": "CON",
      "nome": "Constituição",
      "valor": 14,
      "mod": 2,
      "sg": 2,
      "sgProf": false,
      "desc": "Saúde e resistência física.",
      "pericias": []
    },
    {
      "sigla": "INT",
      "nome": "Inteligência",
      "valor": 10,
      "mod": 0,
      "sg": 4,
      "sgProf": true,
      "desc": "Raciocínio dedutivo, decifração e memória.",
      "pericias": [
        {
          "nome": "Arcanismo",
          "bonus": 0,
          "desc": "Magias, itens mágicos e planos de existência."
        },
        {
          "nome": "História",
          "bonus": 0,
          "desc": "Eventos históricos, linhagens reais e culturas."
        },
        {
          "nome": "Investigação",
          "bonus": 8,
          "desc": "Desvendar conspirações, pistas e armadilhas (Especialização)."
        },
        {
          "nome": "Natureza",
          "bonus": 0,
          "desc": "Terreno, plantas, animais e clima."
        },
        {
          "nome": "Religião",
          "bonus": 0,
          "desc": "Deuses, cultos e símbolos sagrados."
        }
      ]
    },
    {
      "sigla": "SAB",
      "nome": "Sabedoria",
      "valor": 13,
      "mod": 1,
      "sg": 1,
      "sgProf": false,
      "desc": "Percepção e leitura de intenções.",
      "pericias": [
        {
          "nome": "Intuição",
          "bonus": 5,
          "desc": "Detectar mentiras, segundas intenções e nervosismo."
        },
        {
          "nome": "Lidar com Animais",
          "bonus": 1,
          "desc": "Acalmar ou lidar com animais."
        },
        {
          "nome": "Medicina",
          "bonus": 1,
          "desc": "Diagnosticar ferimentos e venenos."
        },
        {
          "nome": "Percepção",
          "bonus": 9,
          "desc": "Notar emboscadas e detalhes ocultos (Especialização · Passiva 19)."
        },
        {
          "nome": "Sobrevivência",
          "bonus": 1,
          "desc": "Rastros, trilhas e perigos."
        }
      ]
    },
    {
      "sigla": "CAR",
      "nome": "Carisma",
      "valor": 14,
      "mod": 2,
      "sg": 2,
      "sgProf": false,
      "desc": "Infiltração social, manipulação e disfarces.",
      "pericias": [
        {
          "nome": "Atuação",
          "bonus": 2,
          "desc": "Assumir papéis e interpretar identidades."
        },
        {
          "nome": "Enganação",
          "bonus": 10,
          "desc": "Mentir com perfeição e sustentar disfarces (Especialização)."
        },
        {
          "nome": "Intimidação",
          "bonus": 2,
          "desc": "Pressionar alvos com frieza."
        },
        {
          "nome": "Persuasão",
          "bonus": 6,
          "desc": "Convencer e negociar informações."
        }
      ]
    }
  ],
  "talentos": [
    [
      "Talento · Nível 4",
      [
        [
          "Incremento no Valor de Habilidade (+2 Destreza)",
          "Seu treinamento de elite como prodígio dos Duplicantes elevou sua agilidade e precisão ao limite."
        ]
      ]
    ],
    [
      "Talento · Nível 8",
      [
        [
          "Sorrateiro (Skulker · PHB'24)",
          "Você é um fantasma impossível de rastrear nas sombras: <br>• Aumento de Habilidade: +1 em Destreza(fechando 20);<br>• Percepção às Cegas: Você possui Percepção às Cegas(Blindsight) de 3 metros, detectando criaturas invisíveis ou ocultas na escuridão;<br>• Atirador Oculto: Se você estiver escondido e errar um ataque à distância, o erro não revela sua posição;<br>• Neblina de Guerra: Você tem Vantagem em testes de Furtividade para se esconder durante o combate."
        ]
      ]
    ]
  ],
  "habilidadesClasse": [
    [
      "Ladino · Nível 1 e 2",
      [
        [
          "Ataque Furtivo (5d6 de Dano Extra)",
          "Uma vez por turno, você causa +5d6 de dano extra ao atingir uma criatura com uma arma de Acuidade ou à Distância se tiver Vantagem no ataque OU se houver um aliado (como Sarai ou Lumier!) a 1,5m do alvo sem você ter desvantagem."
        ],
        [
          "Ação Ardilosa (Cunning Action)",
          "Em cada um dos seus turnos, você pode usar sua Ação Bônus para realizar as ações Disparada (Dash), Desengajar (Disengage) ou Esconder-se (Hide)."
        ],
        [
          "Maestria de Arma (PHB'24)",
          "Você domina as propriedades especiais das suas Lâminas Psíquicas e armas:<br>• Vex(Irritar — Lâminas Psíquicas / Adagas): Ao acertar uma criatura e causar dano, você ganha Vantagem automática na sua próxima jogada de ataque contra ela antes do fim do seu próximo turno;<br>• Nick(Corte Rápido): Permite realizar o ataque extra da segunda arma leve dentro da própria Ação de Ataque."
        ]
      ]
    ],
    [
      "Ladino · Nível 3 · Lâmina da Alma",
      [
        [
          "Poder Psiônico (8 Dados · d8)",
          "Você possui 8 Dados de Energia Psiônica (d8) (recupera todos no Descanso Longo, ou 1 dado em Descanso Curto):<br>• Aprimoramento Psiônico: Se você falhar em um teste de perícia em que tenha proficiência, pode rolar 1d8 e somar ao resultado — você só gasta o dado se o teste passar!<br>• Sussurros Psíquicos: Como Ação, conecta telepaticamente até 4 aliados(Sarai, Dyll e Lumier) a até 1, 5 km de distância por 8 horas(1x / dia grátis, sem gastar dado)."
        ],
        [
          "Lâminas Psíquicas (Psychic Blades)",
          "Sempre que realizar a ação Atacar, você manifesta uma lâmina de pura energia psiônica na mão livre (não deixa marca física de ferimento!):<br>• Ataque Principal: +9 para acertar(corpo a corpo ou arremesso até 18m), causando 1d6 + 5 de dano Psíquico(+ 5d6 se Ataque Furtivo);<br>• Ataque Secundário(Ação Bônus): Após atacar com a primeira lâmina, manifesta uma segunda lâmina como Ação Bônus(+9 para acertar, 1d4 + 5 de dano Psíquico)."
        ]
      ]
    ],
    [
      "Ladino · Nível 5 e 7",
      [
        [
          "Esquiva Sobrenatural (Uncanny Dodge · Reação)",
          "Quando um atacante que você possa ver acertar você com um ataque, use sua Reação para reduzir o dano sofrido pela metade."
        ],
        [
          "Golpe Astuto (Cunning Strike · PHB'24)",
          "Ao causar Ataque Furtivo (5d6), você pode abrir mão de dados de d6 para aplicar efeitos táticos sem gastar recursos:<br>• Veneno(Custa 1d6): O alvo faz teste de Constituição(CD 17) ou fica Envenenado por 1 minuto;<br>• Derrubar(Custa 1d6): O alvo faz teste de Destreza(CD 17) ou cai Caído(Prone) no chão(dando Vantagem para Sarai e Lumier espancarem ele!);<br>• Recuar(Custa 1d6): Você se move até metade do seu deslocamento(4,5m) imediatamente sem provocar ataques de oportunidade."
        ],
        [
          "Evasão (Nível 7)",
          "Em efeitos que pedem teste de resistência de Destreza para metade do dano, você sofre 0 de dano se passar e apenas metade se falhar."
        ]
      ]
    ],
    [
      "Ladino · Nível 9 · Lâmina da Alma",
      [
        [
          "Lâminas da Alma (Soul Blades · Nível 9)",
          "Seu domínio psiônico atinge um novo patamar:<br>• Golpes Teleguiados(Homing Strikes): Se você errar um ataque com sua Lâmina Psíquica, role 1 Dado Psiônico(d8) e some ao ataque.Se transformar o erro em acerto, gasta o dado; se ainda errar, não gasta o dado!<br>• Teleporte Psíquico(Psychic Teleportation): Como uma Ação Bônus, gaste 1 Dado Psiônico(d8), arremesse uma Lâmina Psíquica em um espaço desocupado a até 10 × o resultado do d8 pés(de 3m até 24 metros!) e teleporte- se instantaneamente para lá."
        ]
      ]
    ]
  ],
  "usos": [
    {
      "id": "psi",
      "nome": "Dados Psiônicos (d8)",
      "max": 8,
      "curto": false
    },
    {
      "id": "sus",
      "nome": "Sussurros Psíquicos (Grátis)",
      "max": 1,
      "curto": false
    },
    {
      "id": "rec",
      "nome": "Recuperar 1 Dado Psiônico",
      "max": 1,
      "curto": true
    },
    {
      "id": "ven",
      "nome": "Veneno da Adaga (1x/dia)",
      "max": 1,
      "curto": false
    }
  ],
  "magias": {
    "lista": [
      {
        "nome": "Combo 1 · Assassinato Silencioso (2 Golpes + Furtivo)",
        "circulo": 0,
        "dominio": false,
        "meta": "Ação + Ação Bônus · Dano Psíquico",
        "texto": "O golpe que tirou a vida do Rei Ébano sem deixar rastros físicos:<br>• 1º Golpe(Ação): Manifesta a Lâmina Psíquica(+ 9 para acertar, com Vantagem se estiver escondido ou se um aliado estiver colado no alvo).Causa 1d6 + 5 Psíquico + 5d6 de Ataque Furtivo(e ativa Maestria Vex, dando Vantagem no próximo golpe!).<br>• 2º Golpe(Ação Bônus): Manifesta a segunda Lâmina Psíquica(+9 para acertar com Vantagem), causando 1d4 + 5 Psíquico.<br>• Dano Total: 1d6 + 1d4 + 5d6 + 10(média de 33, 5 de dano psíquico puro por turno sem gastar nenhum recurso!)."
      },
      {
        "nome": "Combo 2 · Golpe Astuto: Derrubar para o Esquadrão",
        "circulo": 0,
        "dominio": false,
        "meta": "Controle Tático · Custa 1d6 do Furtivo",
        "texto": "Ideal para trabalhar em equipe com Sarai e Lumier na linha de frente:<br>• Ao acertar seu Ataque Furtivo, abra mão de apenas 1d6(causando ainda 4d6 extras) para forçar o inimigo a fazer um teste de Destreza(CD 17).<br>• Se falhar, o alvo cai Caído(Prone) no chão — garantindo que todos os golpes corpo a corpo de Sarai e Lumier tenham Vantagem!"
      },
      {
        "nome": "Combo 3 · Golpe Teleguiado (Nunca Errar o Furtivo)",
        "circulo": 1,
        "dominio": false,
        "meta": "Nível 9 · Custa 1 Dado Psiônico (só se acertar)",
        "texto": "Quando você precisa garantir que um chefe tome seus 5d6 de Ataque Furtivo:<br>• Se a rolagem da sua Lâmina Psíquica(+9) não superar a CA do inimigo, role 1d8(Dado Psiônico) e some ao ataque.<br>• Você só gasta o Dado Psiônico se o número transformou o erro em acerto!"
      },
      {
        "nome": "Combo 4 · Teleporte Psíquico (Infiltração e Fuga)",
        "circulo": 1,
        "dominio": false,
        "meta": "Nível 9 · Ação Bônus · 1 Dado Psiônico",
        "texto": "Atravessa grades, telhados, abismos ou sai de cercos mortais:<br>• Como Ação Bônus, gaste 1 Dado Psiônico(d8) e arremesse sua Lâmina Psíquica até o ponto desejado(alcance de 3m até 24 metros, dependendo do d8). Você desaparece e surge instantaneamente onde a lâmina caiu, ficando ainda com sua Ação Principal livre para atacar ou usar Disparada!"
      },
      {
        "nome": "Combo 5 · Rede Mental do Esquadrão (Sussurros Psíquicos)",
        "circulo": 2,
        "dominio": false,
        "meta": "Suporte Tático · 8 Horas de Duração",
        "texto": "Como Ação (1x/dia grátis), você conecta mentalmente Zahir, Sarai, Dyll e Lumier por 8 horas.<br>• Todos podem conversar telepaticamente a até 1, 5 quilômetro de distância sem emitir nenhum som — perfeito para emboscadas silenciosas e infiltrações coordenadas!"
      },
      {
        "nome": "Combo 6 · Detetive Infalível (Aprimoramento Psiônico)",
        "circulo": 2,
        "dominio": false,
        "meta": "Perícias · Só gasta se passar",
        "texto": "Para decifrar documentos secretos de Arcantos, mentiras de nobres ou abrir fechaduras impossíveis:<br>• Sempre que falhar em qualquer perícia proficiente(como Investigação + 8, Enganação + 10 ou Furtividade + 13), role 1d8 e some ao teste.Se ainda falhar, você não gasta o Dado Psiônico."
      }
    ],
    "resumo": "Marque abaixo seus Dados Psiônicos (d8) ou use a aba de Usos. Como Ladino, seus ataques não gastam espaços de magia.",
    "nomeCiclos": "Nível",
    "nomeEspacos": "Dados Psiônicos (d8)",
    "nomeRestantes": "Restantes",
    "nomeRegra": "Ver Regras de Furtividade e Ataque Furtivo",
    "filtroTodas": "Todos os Combos",
    "filtroTruques": "0 Recursos",
    "filtroSub": "Psiônicos",
    "filtros": {
      "1": "Nível 9 (Lâminas)",
      "2": "Utilitários"
    },
    "niveis": [
      9
    ],
    "espacos": [
      8
    ],
    "regra": "Dicas de Combate do Zahir:<br>• Como ativar Ataque Furtivo(5d6) sempre: Basta atacar qualquer inimigo que esteja a 1, 5m de Sarai ou Lumier, OU usar sua Ação Bônus para se esconder(Furtividade + 13 com Vantagem pela Capa Élfica).<br>• Defesa Máxima: Se tomar um golpe pesado, use sua Reação(Esquiva Sobrenatural) para cortar o dano pela metade!"
  },
  "equipamentos": [
    [
      "Equipamentos de Combate",
      [
        [
          "Itens Mágicos (Sintonizados)",
          [
            "Capa Élfica (Cloak of Elvenkind · Incomum · Sintonização) Descrição visual: Um manto escuro de tecido planar que altera sutilmente sua tonalidade para se fundir às sombras e à penumbra do Eclipse. Efeito: Enquanto estiver com o capuz erguido, testes de Sabedoria(Percepção) feitos para vê - lo têm Desvantagem, e você tem Vantagem em testes de Destreza(Furtividade).",
            "Adaga do Veneno (Dagger of Venom · Rara · Sem Sintonização) Descrição visual: Uma lâmina curva de aço negro com sulcos que destilam toxina esmeralda.  Efeito: Concede + 1 nas jogadas de ataque e dano(+10 para acertar, 1d4 + 6).Como Ação Bônus(1x / dia), reveste a lâmina com veneno mortal por 1 minuto: ao acertar, o alvo faz teste de Constituição(CD 15) ou sofre + 2d10 de dano de veneno e fica Envenenado por 1 minuto."
          ]
        ],
        [
          "Armadura",
          [
            "Armadura de Couro Batido (Comum) • Leve e silenciosa(CA 12 + 5 Des = 17)."
          ]
        ],
        [
          "Armas",
          [
            "Lâminas Psíquicas (Habilidade de Classe) • Manifestadas à vontade sem ocupar espaço físico.Acerto: +9 | Dano: 1d6 + 5 Psíquico(1º golpe) e 1d4 + 5 Psíquico(2º golpe na Ação Bônus).",
            "Arco Curto (Maestria: Vex) • Acerto: +9 | Dano: 1d6 + 5 perfurante | Alcance: 24m / 96m(para disparos longos onde o arremesso de 18m das lâminas não alcança)."
          ]
        ]
      ]
    ],
    [
      "Inventário e Itens Utilitários",
      [
        [
          "Kit de Espionagem e Infiltração",
          [
            "Ferramentas de Ladrão (para abrir fechaduras e desarmar armadilhas)",
            "Kit de Disfarce e Kit de Falsificação (para criar documentos e identidades falsas)",
            "Caderno cifrado com anotações sobre Hamã, Vasti, Arcantos, Karkarrask e os espelhos dimensionais",
            "Poções de Cura - 2 unidades (Ação Bônus para beber, recupera 2d4 + 2 PV)",
            "Corda de seda (15 m), arpéu escuro e rações de viagem"
          ]
        ]
      ]
    ]
  ],
  "dinheiro": 30,
  "cidade": "Noaria",
  "combate": {
    "ca": 17,
    "prof": 4,
    "iniciativa": 5,
    "deslocamento": "9 m",
    "cd": 17,
    "bonusDano": 5,
    "ataques": [
      {
        "nome": "Lâmina Psíquica",
        "bonus": 9,
        "icone": "🗡️"
      },
      {
        "nome": "Adaga do Veneno +1",
        "bonus": 10,
        "icone": "🧪"
      },
      {
        "nome": "Arco Curto",
        "bonus": 9,
        "icone": "🏹"
      }
    ],
    "comoFunciona": "C.A: Couro Batido (12) + Mod. Des (5) = 17 (corta dano pela metade na Reação com Esquiva Sobrenatural).<br> Iniciativa: Mod.Des(5).<br> Ataque(Lâminas / Arco): Prof(4) + Mod.Des(5) = + 9(Adaga do Veneno + 1 tem + 10).<br>• Dano Furtivo: 1d6 + 5 Psíquico + 5d6 Ataque Furtivo(+ 1d4 + 5 Psíquico no 2º golpe).<br>C.D.Psiônica / Golpe Astuto: 8 + Prof(4) + Mod.Des(5) = 17."
}
};
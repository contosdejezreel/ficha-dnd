// Edite os valores abaixo e salve. Guia completo de campos: README.md
// Cuidado: mantenha aspas, vírgulas e colchetes. O Descanso/estado do jogo (PV, espaços, anotações) fica salvo no aparelho do jogador.
window.PERSONAGEM = {
  "id": "Sarai",
  "nome": "Sarai",
  "titulo": "Sarai",
  "raca": "Shifter",
  "classe": "Monge",
  "subclasse": "do Caminho da Mão Aberta",
  "nivel": 9,
  "xp": {
    "atual": 0,
    "proximo": 16000
  },
  "imagens": ["img/sarai.png"],
  "pv": {
    "max": 90,
    "nota": "Por nível: 1d8 + MOD Con"
  },
  "mensagemResistir": "Eu te falei, você é a uma força sobrenatural! Malahin te deu uma segunda chance, você sobreviverá! - Behmot",
  "antecedente": {
    "nome": "A Nomade",
    "texto": "Uma Viajante Distante,  também chamada de Filha de Zeyon, um lugar que a maioria das pessoas da região sequer sabe que existe, tendo no máximo ouvido histórias absurdas. Criada e treinada pelo próprio Behmot para se tornar uma força sobrenatural.",
    "atributos": "+2 Des · +1 Con"
  },
  "idiomas": "Você pode falar, ler e escrever: Comum • ÉLfico • Orc • Druídico • Dracônico",
   "tracosRaciais": [
    [
      "Visão no escuro",
      "Você possui visão superior em condições de escuridão e penumbra. Você enxerga na penumbra a até 18 metros como se fosse plena luz, e na escuridão como se fosse penumbra. Você não consegue discernir cores na escuridão, apenas tons de cinza."
    ],
    [
      "Velocidade",
      "Sua velocidade de caminhada base é de 9m."
    ],
    [
      "Sentidos Aguçados",
      "Você possui proficiência em Percepção."
    ],
    [
      "Transformação",
      "Como uma ação bônus, você pode assumir uma aparência mais bestial. Essa transformação dura 1 minuto, até você morrer ou até retornar à sua aparência normal como uma ação bônus. Ao se transformar, você ganha pontos de vida temporários iguais ao seu nível + seu modificador de Constituição (mínimo de 1 ponto de vida temporário)."
    ]
  ],
  "historiaTitulo": "A Filha de Zeyon",
  "historia": [
    "Origem e o Fio Partido: Nascida em Zeyon e criada sob os cuidados de Behmot, Sarai cresceu vendo os pais lutarem contra horrores no mundo dos mortais — um sacrifício que a manteve viva, mas cobrou o preço mais alto. Ao lado de uma antiga amiga, também treinada por Behmot, recebeu o aviso claro sobre o mundo dos mortas e o destino de uma alma que facilmente se corrompe.",
    "A Ruptura e o Colapso: Enquanto Sarai se moldou como instrumento de Malahim, a amiga abraçou a corrupção e o poder proibido. No confronto final ao lado de Lumier e seu exército, Sarai estava pronta para matá-la sem medir esforços. O impacto das magias e o ritual fora de controle romperam os planos: a Bruxa ficou selada numa dimensão espelhada, Lumier foi transportado para outro plano, e Sarai foi lançada de volta a Zeyon.",
    "A Cobrança e o Desvio: Em Zeyon, diante da cobrança de Behmot sobre o que realmente restou daquela batalha, Sarai assume a necessidade de retornar para dar o golpe final. Ao tentar voltar ao ponto do espelho, o desvio da ruptura a joga em Onur, meses depois do grande desastre, o conhecido Dia que a Estrela Caiu em Onur. Unindo forças com Dyll para conseguirem sobreviver, Sarai passou os meses se perguntando como isso aconteceu. Mas isso não a impedirá de achar uma maneira de retornar para o ponto que cuminou tudo isso!"
  ],
  "personalidade": [
    [
      "Recurso: Olhos em Você",
      "“Seu sotaque, maneirismo, modos de linguagem e talvez até sua aparência lhe marcam como estrangeiros, e enqunato isso pode ser perigoso também chama atenção de pessoas curiosas com sua história.”"
    ],
    [
      "Como ela é",
      "“Intensa e Caótica. Cheia de presença física, unindo a massa e a resistência teimosa do pai meio-orc com os reflexos rápidos, o olhar atento e a letalidade da mãe tabaxi sob a pele Shifter. Tem postura firme e disciplinada de monge treinada por Behmot em Zeyon, enxergando-se como instrumento de Malahim e frequentemente como a solução prática quando o plano pede alguém capaz de aguentar o tranco. Respeita hierarquia e mestres de verdade, mas não tem papas na língua nem paciência para pose vazia.”"
    ],
    [
      "Hábito · Sempre Pronta",
      "Antes de aceitar um comando, ela estala os nós dos dedos, os pulsos ou o pescoço enquanto avalia o espaço e quem está no comando — mas só cumpre a hierarquia quando reconhece autoridade.”"
    ],
    [
      "Ideal · Sem Medo",
      "“A verdadeira força não se esconde atrás de desculpas, relíquias ou hesitação; ela nasce quando o espírito e o corpo se alinham sem medo do impacto.”"
    ],
    [
      "Defeito Isso foi tudo?",
      "“Secretamente (ou nõa) a briga já começou, ela tende a achar que aguenta qualquer pancada — como ficar parada recebendo a porrada de um troll descontrolado ou encarar o fogo de frente achando que se queimar é detalhe — o que pode levá-la a absorver dano demais antes de recuar.”"
    ],
    [
      "Lema",
      "“Nada pode ferir uma alma inabalável!”"
    ]
  ],
  "atributos": [
    {
      "sigla": "FOR",
      "nome": "Força",
      "valor": 10,
      "mod": 0,
      "sg": 4,
      "sgProf": false,
      "desc": "Potência física: levantar, empurrar, puxar ou quebrar.",
      "pericias": [
        {
          "nome": "Atletismo",
          "bonus": 6,
          "desc": "Pular longe, nadar em águas agitadas, quebrar algo."
        }
      ]
    },
    {
      "sigla": "DES",
      "nome": "Destreza",
      "valor": 18,
      "mod": 4,
      "sg": 4,
      "sgProf": false,
      "desc": "Agilidade, reflexos e equilíbrio.",
      "pericias": [
        {
          "nome": "Acrobacias",
          "bonus": 8,
          "desc": "Manter-se em pé ou fazer acrobacias."
        },
        {
          "nome": "Furtividade",
          "bonus": 8,
          "desc": "Mover-se sem ser notado."
        },
        {
          "nome": "Prestidigitação",
          "bonus": 4,
          "desc": "Furtar, ocultar objetos, truques de mão."
        }
      ]
    },
    {
      "sigla": "CON",
      "nome": "Constituição",
      "valor": 14,
      "mod": 2,
      "sg": 0,
      "sgProf": false,
      "desc": "Saúde e resistência. Soma o mod. de CON na vida a cada nível.",
      "pericias": []
    },
    {
      "sigla": "INT",
      "nome": "Inteligência",
      "valor": 10,
      "mod": 0,
      "sg": 0,
      "sgProf": false,
      "desc": "Raciocínio e memória.",
      "pericias": [
        {
          "nome": "Arcanismo",
          "bonus": 0,
          "desc": "Magias, itens mágicos e planos de existência."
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
      "valor": 15,
      "mod": 2,
      "sg": 2,
      "sgProf": false,
      "desc": "Percepção e fortaleza mental. Resiste a ataques mentais.",
      "pericias": [
        {
          "nome": "Intuição",
          "bonus": 6,
          "desc": "Perceber humor e intenções."
        },
        {
          "nome": "Lidar com Animais",
          "bonus": 2,
          "desc": "Acalmar ou treinar um animal."
        },
        {
          "nome": "Medicina",
          "bonus": 2,
          "desc": "Diagnosticar doenças e causas de morte."
        },
        {
          "nome": "Percepção",
          "bonus": 6,
          "desc": "Notar o que passa despercebido."
        },
        {
          "nome": "Sobrevivência",
          "bonus": 2,
          "desc": "Rastros, comida, trilhas e perigos naturais."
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
      "desc": "Confiança e charme. Afirmar sua identidade.",
      "pericias": [
        {
          "nome": "Atuação",
          "bonus": 0,
          "desc": "Contar história, tocar música, dançar."
        },
        {
          "nome": "Enganação",
          "bonus": 0,
          "desc": "Mentira convincente ou disfarce."
        },
        {
          "nome": "Intimidação",
          "bonus": 0,
          "desc": "Ameaçar alguém para obter o que quer."
        },
        {
          "nome": "Persuasão",
          "bonus": 0,
          "desc": "Convencer com honestidade e graça."
        }
      ]
    }
  ],
  "talentos": [
    [
      "Talento · Nível 4",
      [
        [
          "Tocada pelas Fadas",
          "Sua exposição à magia dos Portões de Zeyon lhe concede os seguintes benefícios: <br><br> • <b>Aumento da pontuação de habilidade</b> +1 de Sabedoria;<br><br> • <b>Magia Feérica.</b> Você tem o feitiço <b>Passo Místico</b> (Passo Nebuloso). Você pode conjurar <b>2 vezes</b> essa magia sem gastar um espaço de magia. Depois de lançar o feitiço, você não poderá lançar esse feitiço dessa maneira novamente até terminar um Descanso Longo."
        ]
      ]
    ],
    [
      "Talento · Nível 8",
      [
        [
          "Adepto Marcial",
          "Você tem treinamento marcial que lhe permite realizar manobras especiais de combate. Você obtém os seguintes benefícios (<b>4 vezes | valor d6</b>): <br><br>• <b>Resposta.</b> Quando uma criatura erra você em um ataque corpo a corpo, <b>você pode usar sua reação</b> e gastar um dado de superioridade para fazer um ataque corpo a corpo contra a criatura. Se acertar, você <b>adiciona o dado de superioridade à jogada de dano</b> do ataque;<br>• <b>Observação:</b> Desafio é igual a 8 + seu bônus de prof + seu Mod. Des = <b>C.D: 16</b>;<br>• <b>Manobra de Troca.</b> Quando você estiver a até 7,5 metro de uma criatura em seu turno, você pode gastar um dado de superioridade e trocar de lugar com aquela criatura, desde que você gaste pelo menos 1,5 metro de movimento e a criatura esteja disposta e não esteja incapacitada. Este movimento não provoca ataques de oportunidade. Jogue o dado de superioridade. Até o início do seu próximo turno, você ou a outra criatura (à sua escolha) ganha um bônus na CA igual ao número rolado. Você recupera seus dados de superioridade gastos quando termina um descanso curto ou longo."  
        ]
      ]
    ]
  ],
  "habilidadesClasse": [ 
    [
      "Racial · Transformação",
      [
        [
         
          "Mutação",
          "Enquanto assumir a mutação, suas mãos se transformam em <b>Garras Escuras.</b> Como uma Ação Bônus, você se transforma por 1 minuto e <b>ganha Pontos de Vida Temporários iguais ao seu nível + seu modificador de Constituição</b>. No nível 9, você ganha 9 + Constituição em PV temporários (<b>12</b>)."
       
        ]
      ]
    ],
    [
      "Monge · Nível 1",
      [
        [
          "Artes Marciais",
          "Sua prática de artes marciais lhe dá domínio de estilos de combate que usam suas armas ou <b>Ataque Desarmado</b>, que são as seguintes:<br><br>• <b>Ataque Desarmado Bônus.</b> Você pode realizar um Ataque Desarmado como uma Ação Bônus.<br>• <b>Dado de Artes Marciais.</b> Você pode rolar <b>1d8 no lugar do dano normal</b> de suas armas ou do Ataque Desarmado. (Este dado muda conforme você ganha níveis de Monge).<br>• <b>Ataques Destros.</b> Você usa seu <b>modificador de Destreza</b> em vez de seu modificador de Força para as <b>jogadas de ataque e dano</b>. Além disso, quando você usa a opção <b>Agarrar</b> ou <b>Empurrar</b> você pode usar seu modificador de Destreza para determinar a CD de salvamento."
        ],
        [
          "Defesa Não Blindada",
          "Enquanto você <b>não estiver usando armadura</b> ou <b>empunhando um Escudo</b>, sua Classe de Armadura (<b>C.A</b>) básica será igual a <b>10 + mod. Des + Mod. Sab</b> (Natural)."
        ]
      ]
    ],
    [
      "Monge · Nível 2",
      [
        [
          "Foco do Monge (9 pontos)",
          "Seu foco e treinamento marcial permitem que você aproveite uma energia extraordinária dentro de você. Esta energia é representada por Pontos Focais. Você pode gastar esses pontos para aprimorar ou alimentar certos recursos do Monge. Você começa a conhecer três desses recursos:<br><br>• <b>Rajada de Golpes.</b> Você pode gastar <b>1 Ponto de Foco</b> para realizar <b>2 Ataques Desarmados</b> como uma Ação Bônus.<br>• <b>Dado de Artes Marciais.</b> Você pode rolar <b>1d8 no lugar do dano normal</b> de suas armas ou do Ataque Desarmado. (Este dado muda conforme você ganha níveis de Monge).<br>• <b>Ataques Destros.</b> Você usa seu <b>modificador de Destreza</b> em vez de seu modificador de Força para as <b>jogadas de ataque e dano</b>. Além disso, quando você usa a opção <b>Agarrar</b> ou <b>Empurrar</b> você pode usar seu modificador de Destreza para determinar a CD de salvamento.<br><br>Quando você gasta um Ponto de Foco, ele fica indisponível até você terminar um Descanso Curto ou Longo, ao final do qual você recupera todos os pontos gastos."
        ],
        [
          "Movimento Sem Armadura",
          "Enquanto você <b>não estiver usando armadura</b> ou <b>empunhando um Escudo</b>, sua Classe de Armadura (<b>C.A</b>) básica será igual a <b>10 + mod. Des + Mod. Sab</b> (Natural)."
        ],
        [
          "Metabolismo Estranho",
          "Ao rolar <b>Iniciativa</b>, você pode <b>recuperar todos os Pontos de Foco gastos.</b> Ao fazer isso, jogue seu dado de <b>Artes Marciais</b> e recupere um número de <b>Pontos de Vida igual ao seu nível de Monge + (1d8).</b> Depois de usar esse recurso, você não poderá usá-lo novamente até terminar um Descanso Longo."
        ]
      ]
    ],
    [
      "Monge · Nível 3",
      [
        [
          "Desviar Ataques",
          "Quando uma jogada de ataque atinge você e seu dano inclui dano de concussão, perfurante ou cortante, você pode <b>realizar uma Reação</b> para reduzir o dano total do ataque contra você. A <b>redução é igual a 1d10 mais seu modificador de Destreza</b> e nível de Monge. <br>Se você reduzir o dano a 0, poderá gastar <b>1 Ponto de Foco para redirecionar parte da força do ataque.</b> Se você fizer isso, escolha uma criatura que você possa ver a até 1,5 metro de você mesmo se o ataque for corpo a corpo ou uma criatura que você possa ver a até 18 metros de você que não esteja atrás de Cobertura Total se o ataque for à distância. Essa criatura deve ser bem sucedida em um teste de resistência de Destreza ou sofrerá dano igual a duas jogadas de seu dado de Artes Marciais mais seu modificador de Destreza. O dano é do mesmo tipo causado pelo ataque."
        ]
      ]
    ],
    [
      "Monge · Nível 3 · Caminho do Vazio",
      [
        [
          "Toque Entrópico",
          "Quando você adota esta Tradição no 3º nível, você aprende a recorrer ao poder do vazio para destruir. Como uma ação, você pode tocar um objeto minúsculo e não mágico que não esteja sendo usado ou carregado e desviá-lo para um espaço extradimensional. O objeto permanece neste espaço extradimensional enquanto você conseguir manter sua concentração nele, como se estivesse se concentrando em um feitiço. Se você mantiver a concentração por 1 hora, o objeto será destruído permanentemente. Se você perder sua concentração, o objeto reaparecerá em um espaço desocupado, o mais próximo possível de sua localização anterior. Depois de usar esse recurso para destruir e objetar permanentemente, você não poderá usá-lo novamente até terminar um descanso longo, a menos que gaste 3 pontos de ki para usar esse recurso novamente. O tamanho dos objetos não mágicos que você pode destruir com esse recurso aumenta à medida que você ganha níveis nesta classe: no 6º nível (Médio), no 11º nível (Grande) e no 17º nível (Enorme)."
        ],
        [
          "Portadora do Vazio",
          "A partir do 3º nível, sua conexão com o vazio permite que você canalize seu poder através de seus ataques. Uma vez por turno, quando você atinge uma criatura com um ataque desarmado ou ataque com arma de monge, você pode gastar 1 ponto de ki para causar 1d12 de dano de força adicional ao alvo. Se você usar esse recurso para causar dano de força a uma criatura que esteja se concentrando em uma magia, ela terá desvantagem em seu teste de resistência de Constituição para manter sua concentração."
        ]
      ]
    ],
    [
      "Monge · Nível 4",
      [
        [
          "Queda Lenta",
          "Você pode realizar uma Reação ao cair para reduzir qualquer dano causado pela queda em uma quantidade igual a cinco vezes o seu nível de Monge. (Reduz 45 de dano de queda)"
        ]
      ]
    ],
    [
      "Monge · Nível 5",
      [
        [
          "Ataque Extra",
          "Sua prática de artes marciais lhe dá domínio de estilos de combate que usam suas armas ou <b>Ataque Desarmado</b>, que são as seguintes:<br><br>• <b>Ataque Desarmado Bônus.</b> Você pode realizar um Ataque Desarmado como uma Ação Bônus.<br>• <b>Dado de Artes Marciais.</b> Você pode rolar <b>1d8 no lugar do dano normal</b> de suas armas ou do Ataque Desarmado. (Este dado muda conforme você ganha níveis de Monge).<br>• <b>Ataques Destros.</b> Você usa seu <b>modificador de Destreza</b> em vez de seu modificador de Força para as <b>jogadas de ataque e dano</b>. Além disso, quando você usa a opção <b>Agarrar</b> ou <b>Empurrar</b> você pode usar seu modificador de Destreza para determinar a CD de salvamento."
        ],
        [
          "Golpe Atordoante",
          "Uma vez por turno, quando você acertar uma criatura com uma arma de Monge ou um Ataque Desarmado, você pode gastar 1 Ponto de Foco para tentar um ataque atordoante. O alvo deve fazer um teste de resistência de Constituição. Se falhar, o alvo fica com a condição Atordoado até o início do seu próximo turno. Em um teste bem-sucedido, a Velocidade do alvo é reduzida à metade até o início do seu próximo turno, e a próxima jogada de ataque feita contra o alvo antes disso terá Vantagem."
        ]
      ]
    ],
    [
      "Monge · Nível 6",
      [
        [
          "Ataques Fortalecidos",
          "Sempre que você causa dano com seu Ataque Desarmado, ele pode causar dano de Força à sua escolha ou seu tipo de dano normal."
        ]
      ]
    ],
    [
      "Monge · Nível 6 · Caminho do Vazio",
      [
        [
          "Passo Vorpal",
          "A partir do 6º nível, quando você usa Passo do Vento, você utiliza o poder do vazio para se desincorporar. Até o final do seu turno atual, você pode se mover através de objetos e criaturas não-mágicas como se fossem terrenos difíceis. Se você terminar esse movimento dentro de um objeto ou criatura, você será instantaneamente desviado para o espaço desocupado mais próximo, sofrendo 1d10 de dano de força para cada 1,5 metro que você for forçado a se mover."
        ],
        [
          "Alma Vazia",
          "No 6º nível, você aprende a lutar sem ser oprimido por sua própria energia vital. Quando você não tiver mais ki, sua velocidade de movimento aumenta em 3 metros e você ganha pontos de vida temporários iguais ao seu modificador de Sabedoria (mínimo de 1) no início de cada um de seus turnos."
        ]
      ]
    ],
    [
      "Monge · Nível 7",
      [
        [
          "Evasão",
          "Quando você está sujeito a um efeito que permite que você faça um teste de resistência de Destreza para sofrer apenas metade do dano, você não sofre nenhum dano se tiver sucesso no teste de resistência e apenas metade do dano se falhar. Você não se beneficia deste recurso se tiver a condição Incapacitado ."
        ]
      ]
    ],
    [
      "Monge · Nível 9",
      [
        [
          "Movimento Acrobático",
          "Enquanto não estiver usando armadura ou empunhando um escudo, você ganha a habilidade de se mover ao longo de superfícies verticais e através de líquidos no seu turno sem cair durante o movimento."
        ]
      ]
    ]
  ],
  "usos": [ 
    {
      "id": "tgn",
      "nome": "Transformação",
      "max": 4,
      "curto": true
    },
    {
      "id": "sup",
      "nome": "Superioridade",
      "max": 4,
      "curto": true
    },
    {
      "id": "mgf",
      "nome": "Passo Místico",
      "max": 2,
      "curto": true
    }
  ],
   "magias": {
    "lista": [
      {
        "nome": "Entrando em Cena",
        "circulo": 0,
        "dominio": false,
        "meta": "Preparando Ação para combate",
        "texto": "Nos primeiros turnos, <b>ative seus bônus</b> para não perder pressão ofensiva. <br><br>Esolha uma Ação Bônus de Abertura (1 por turno):<br>• <b>Mutação:</b> Ganha <b>8 PV temporário</b> e <b>+3m de deslocamento</b>;<br>• <b>Garra Mística</b> (1/dia - 1min): Garras do Vazio com <b>alcance de 4,5m</b> e causam <b>+1d6</b> de dano Necrótico por golpe;<br>• <b>Bruxaria</b> (Ver Encantamento): Amaldiçoa o alvo para tomar <b>+1d6</b> de dano Necrótico por golpe. "
      },
      {
        "nome": "Custo: Zero",
        "circulo": 0,
        "dominio": false,
        "meta": "Ação + Ação Bônus + Deslocamento",
        "texto": "Com sua velocidade pelo campo de batalha, você desfere 3 golpes no inimigo. Uma variação de acrobacias, socos ou usando suas garras e chutes.<br> • Ataque e Dano: <b>2</b> ataques na Ação <b>+ 1</b> Artes Marciais (Ataque Bônus) com <b>+9 para acertar</b> (d20+9), causando <b>1d8+5</b> cada golpe, totalizando <b>3d8 + 15 de dano</b> de força ou cortante.<br>O dano sobe para 3d8 + 15 + <b>3d6</b> se o alvo estiver com <i>Bruxaria</i> (ver em Palavra de Agouro)."
      },
      {
        "nome": "Palavras de Agouro",
        "circulo": 1,
        "dominio": false,
        "meta": "Ação + Bruxaria + Deslocamento",
        "texto": "'Minhas garras contra a sua lâmina, quer me ver quebrá-la como um graveto?!' ou 'É só isso? Minha vez!' Seja qual for a frase entoada, um encantamento sobre você é criado com a Força das Palavras do Vazio, como uma bruxaria, tornando-a mais forte.<br><br><b>Como Funciona:</b> Com <b>Ação Bônus</b> (alcance 27m), você amaldiçoa um alvo por até <b>1 hora</b> (Concentração). Toda vez que você acertar esse alvo com um ataque, causa <b>+1d6</b> de dano Necrótico extra. Além disso, você impõe <b>desvantagem</b> nos testes de um atributo à escolha (Destreza de preferência).<br><br> Ataque e Dano (Combo):<br> • 1 Turno - Use sua bruxaria (Ação Bônus) e faça <b>2 ataques</b> na Ação. Para ficar ainda mais forte, gaste <b>1 Ki</b> usando Portadora do Vazio. Dano total: <b>2d8</b> (2 ataque) + <b>10</b> (Mod Des + 1Tatuagem) + <b>2d6</b> (Bruxaria) + <b>1d12</b> (Portadora do Vazio).<br><br>• <b>Turno 2 em diante</b> - Faça seus 4 ataques com <b>Rajada de Golpes</b> (1 Ki) + <b>Portadora do Vazio</b> (1 ki) novamente. Dano Total: <b>4d8</b> (2 Ataques + Rajada de Golpes)  + <b>10</b> (Mod Des + 1Tatuagem) + <b>4d6</b> (Bruxaria) + <b>1d12</b> (Portadora do Vazio) em um único turno, mas <b>gastará 3 Ki</b> (1 - Rajada de Golpe | 2 - Portadora do Vazio).     <br><br>Obs: Ao derrotar um inimigo e transferir a 'marca' para outra criatura, é necessário entoar novamente para o poder funcionar, por exemplo - você olha para o oponente ao lado daquele que você acabou de matar e diz com um olhar feroz: 'É você o Próximo?!'"
      },
      {
        "nome": "Garras do Vazios",
        "circulo": 2,
        "dominio": false,
        "meta": "Portadora do Vazio + Tatuagens - Garras Místicas",
        "texto": "Após <i>Entrar em Cena</i> você passa a bater em seus inimigos com a força bruta do Vazio.<br> • <b>Requisito:</b> Precisa estar com <i>Bruxaria</i> ativado.<br> • Ataque e Dano: <b>2</b> atauqes na ação <b>+ 2</b> golpes (Rajada Mística) com <b>+9</b> para acertar (d20+9) à até <b>4,5m de distância</b>, causando <b>4d8</b> (2 Atks + Rajada de Golpes 1 ki) + <b>10</b> (Mod Des + 1 tatuagem) + <b>8d6</b> (Bruxaria + Garras Místicas) + <b>1d12</b> (Portadora do Vazio 1 Ki)"
      },
      {
        "nome": "Matadora de Magos",
        "circulo": 2,
        "dominio": false,
        "meta": "Controlando os conjuradores",
        "texto": "Entendendo que conjuradores sempre trazem risco se eles tiverem apenas poucos segundos para gesticular as mãos ou citar algumas palavras, para você, o tempo de agir tem que ser preciso.<br>. • Ataque e Dano: Faça seus 4 ataques com <b>Rajada de Golpes</b> (1 Ki) + <b>Portadora do Vazio</b> (1 Ki e aplica sobre o alvo <b>desvantagem</b> no teste de Concentração) e se precisar travar o inimigo, <b>gaste + 1 Ki</b> para aplicar no mesmo golpe a habilidade <b>Golpe Atordoante</b> (teste de Constituição <b>CD 14</b>). Dano Total: <b>4d8</b> (2 Ataques + Rajada de Golpes 1 Ki)  + <b>10</b> (Mod Des + 1 Tatuagem) + <b>1d12</b> (Portadora do Vazio 1 Ki) + efeito <b>Atordoado</b> se não passar no teste de resistência de Constituição."
      },
      {
        "nome": "Recuperação Vital",
        "circulo": 3,
        "dominio": false,
        "meta": "1/dia por Descanso Longo",
        "texto": "Se em algum momento, a chance de rolar iniciativa apareceu, é o momento ideal para você retomar o fôlego.<br><br><b>Como Funciona:</b><br><b>1º -</b> Ao rolar Iniciativa (sem gastar nenhuma ação) você ativa <b>Metabolismo Incomum</b>, recuperando todos os <b>9</b> Pontos de Foco (<b>Ki</b>) e curando <b>1d8 + 9 PV</b> (1/vez por Descanso Longo).<br><b>2º -</b> Na sua ação Bônus você ativa <b>Mutação</b> ganhando <b>8 PV</b> Temporários e <b>+ 3m</b> de deslocamento.<br><b>3º -</b> Na ação principal você usa para atacar, desferindo seus <b>2 golpes</b> (normais) <b>+9</b> para acertar e <b>1d8+5</b> por ataque.<br><br><b>Extra:</b> Você pode gastar <b>1</b> ou até <b>2 Ki</b> para usar Portadora do Vazio. Essa habilidade é ativada automaticamente quando acerta um ataque e gasta 1 ponto). Isso causará <b>1</b> ou <b>2d12</b> de dano de força extra e impor desvantagem na concentração do alvo. <br><br> Dano Total: <b>2d8</b> (2 ataques) + <b>10</b> (Mod Des + 1 Tatuagem) + <b>2d12</b> (Portadora do Vazio).<br><br> Você acabou de recuperar todos os Pontos gastos e usou 2 para causar um estrago ainda maior."
      },
      {
        "nome": "Movimento Sobrenatural",
        "circulo": 3,
        "dominio": false,
        "meta": "Infiltração e Troca Tática",
        "texto": "Essa habilidade deve ser usada para atravessar paredes e inimigos até a retaguarda ou resgatar um aliado cercado.<br><br><b>Opção A •</b>Use <b>Passo do Vento</b> na Ação Bônus (0 Ki para Desengajar ou 1 Ki para <b>Desengajar + Disparada</b>). Pelo <b>Passo Vorpal</b>, você se desincorpora e atravessa portas, paredes e inimigos não mágicos até o fim do turno, encerrando com seus <b>2 ataques</b> na Ação (<b>2d8 + 10</b>).<br><br><b>Opção B • </b> Use <b>Passo Nebuloso</b> (1/dia grátis) para teleportar 9m ou selecionar um aliado e gastar seu Dado de Superioridade na <b>Manobra de Troca</b> para trocar de lugar magicamente com ele e conceder <b>+1d6 na CA</b> dele (ou sua), seguindo com seus <b>2</b> ataques na ação, causando <b>2d8+10</b>."
      },
      {
        "nome": "Recuo de Fera",
        "circulo": 3,
        "dominio": false,
        "meta": "Reação",
        "texto": "Se um inimigo terminar o turno a 1,5m de você enquanto <b>estiver transformada</b>, use sua <b>Reação</b> para recuar <b>3 metros sem provocar ataques de oportunidade</b>."
      },
      {
        "nome": "Contra-ataque",
        "circulo": 3,
        "dominio": false,
        "meta": "Reação: Manobra Resposta + Golpe Básico",
        "texto": "Se um inimigo errar um golpe corpo a corpo em você, use sua Reação e seu Dado de Superioridade (d6) para dar 1 ataque desarmado grátis (1d8 + 1d6 + 4)."
      },
      {
        "nome": "Desviar Ataques",
        "circulo": 3,
        "dominio": false,
        "meta": "1/dia por Descanso Longo",
        "texto": "Se sofrer dano contundente, perfurante ou cortante (corpo a corpo ou à distância), use sua Reação para reduzir o dano em 1d10 + 13. Se zerar o dano, gaste 1 Foco para devolver o golpe (teste de Destreza CD 15/14 ou sofre 2d8 + 4 de dano)."
      },
    ],
    "resumo": "Na tabela abaixo, usaremos para marcador dos seus Pontos de Ki para cada habilidade que necessitar desse consumo",
    "nomeCiclos": "Nível",
    "nomeEspacos": "Pontos de Foco (Ki)",
    "nomeRestantes": "Restantes",
    "nomeRegra": "Ver a regra do Foco (Ki)",
    "filtroTodas": "Todos os Combos",
    "filtroTruques": "ATk Básico",
    "filtroSub": "Encantamento",
    "filtros": {
      "1": "Encantamento",
      "2": "custo: 2 Ki",
      "3": "Buffar"
    },
    "niveis": [
      9
    ],
    "espacos": [
      9
    ],
    "regra": "Cada magia de 1º a 5º ciclo gasta um espaço do mesmo ciclo (ou de um maior, para ficar mais forte). Os espaços voltam no Descanso Longo. Componentes: <b>V</b> verbal, <b>S</b> somático, <b>M</b> material."
  },
 "equipamentos": [
    [
      "Equipamentos de Combate",
      [
        [
          "Armadura e escudo",
          [
            "Cota de Malha — C.A 16 (desvantagem em Furtividade, −2)",
            "Escudo — +2 de C.A (total C.A 18)"
          ]
        ],
        [
          "Armas",
          [
            "Poste de Luz — 1d6 (versátil 1d8), Maestria: Drenar",
            "Adaga de reserva — 1d4"
          ]
        ],
        [
          "Itens mágicos",
          [
            "Cordas Élficas (Foco de Conjuração) — +1 ataque e +1 dano",
            "2 Poções de Cura Maior",
            "Bolsa Espaçosa — guarda até 250 kg sem peso extra"
          ]
        ]
      ]
    ],
    [
      "Recompensas da Campanha",
      [
        [
          "Ferramentas",
          [
            "Cantil de 2 L de água",
            "Símbolo Sagrado de prata",
            "Kit de curandeiro (10 usos)"
          ]
        ],
        [
          "Mochila de couro",
          [
            "Livro de Orações",
            "6 pergaminhos de conjuração",
            "8 velas",
            "Giz",
            "Frasco com 300 ml de óleo",
            "Palha para fogo",
            "Corda de seda (15 m)",
            "Rações para 7 dias"
          ]
        ],
        [
          "Materiais para conjuração",
          [
            "Areia",
            "Penas",
            "Mato seco",
            "Incenso",
            "Pederneira de pedras",
            "Diamante de 300 po (Revivificar)",
            "Pó de prata"
          ]
        ]
      ]
    ]
  ],
  "dinheiro": 10,
  "cidade": "Onur",
  "combate": {
    "ca": 18, 
    "prof": 4,
    "iniciativa": 4,
    "deslocamento": "15 m",
    "cd": 14,
    "bonusDano": 5,
    "ataques": [
      {
        "nome": "Ataque",
        "bonus": 9,
        "icone": "⚔️"
      },
      
    ],
    "comoFunciona": "<b>C.A:</b> Mod. Des (4) + Mod. Sab (2) + Braçadeiras (2) = 18 sem armadura<br><b>Iniciativa:</b> Mod. Des (4).<br><b>Ataque:</b> Prof (4) + Mod. Des (4) + Tatuagem (1)<br>• Base de Dano: Artes Marciais (1d8) + Mod Des (4) + Tatuagem (1).<br><b>Magia:</b> Prof (4) + Mod. Sab (2).<br><b>C.D:</b> 8 + Prof (4) + Mod. Sab (2)"
  }
};

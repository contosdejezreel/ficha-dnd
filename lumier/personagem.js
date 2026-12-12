// Edite os valores abaixo e salve. Guia completo de campos: README.md
// Cuidado: mantenha aspas, vírgulas e colchetes. O Descanso/estado do jogo (PV, espaços, anotações) fica salvo no aparelho do jogador.
window.PERSONAGEM = {
  "id": "Lumier",
  "nome": "Lumier",
  "titulo": "Lumier",
  "raca": "Aasimar",
  "classe": "Paladino",
  "subclasse": "do Juramento dos Vigilantes",
  "nivel": 9,
  "xp": {
    "atual": 0,
    "proximo": 16000
  },
  "imagens": ["img/Lumier.png", "img/lumiere.png"],
  "pv": {
    "max": 108,
    "nota": "Máximo por nível: 9 × (10 + 2 Con)"
  },
  "mensagemResistir": "Os céus do Mar Astral me devolveram a este mundo por um propósito... Eu não cairei antes de impedir Maeve!",
  "antecedente": {
    "nome": "Nobre (Jovem Monarca)",
    "texto": "Antigo regente das colônias de Eldovar, você governou com punho de ferro e justiça implacável até ser traído por Kayla — a mulher que amava e que se tornou a bruxa Maeve. Após cair no Mar Astral e selar um juramento diante dos celestiais, retornou a Onur na Era do Eclipse para deter as ameaças de outros planos.",
    "atributos": "+2 For · +1 Car"
  },
  "idiomas": "Você pode falar, ler e escrever: Comum • Celestial • Élfico • Abissal",
  "tracosRaciais": [
    [
      "Resistência Celestial",
      "Graças à sua herança celestial, você possui <b>Resistência a dano Necrótico e dano Radiante</b>."
    ],
    [
      "Mãos Curativas (Healing Hands)",
      "Como uma <b>Ação</b> (1x por Descanso Longo), você toca uma criatura e rola um número de <b>d4</b> igual ao seu Bônus de Proficiência (<b>4d4</b> no nível 9), curando essa quantidade de Pontos de Vida."
    ],
    [
      "Portador da Luz (Light Bearer)",
      "Você conhece o truque <b>Luz (Light)</b>, usando Carisma como atributo de conjuração (essencial para iluminar a penumbra eterna dos Ciclos do Eclipse)."
    ],
    [
      "Revelação Celestial (Nível 3+)",
      "Como uma <b>Ação Bônus</b> (1x por Descanso Longo, dura <b>1 minuto</b>), você libera sua natureza angelical. Escolha uma manifestação ao ativar:<br><br>• <b>Asas Radiantes:</b> Asas espectrais de luz brotam de suas costas, concedendo <b>deslocamento de voo igual ao seu deslocamento (9m)</b>;<br>• <b>Manto Necrótico:</b> Libera uma aura sombria que força criaturas a até 3m a fazerem teste de Carisma (<b>CD 16</b>) ou ficarem <b>Amedrontadas</b> até o fim do seu próximo turno;<br>• <b>Dano Extra:</b> Uma vez em cada um dos seus turnos, ao causar dano com um ataque ou magia, você causa <b>+4 de dano Radiante</b> (ou Necrótico) adicional (igual ao seu Bônus de Proficiência)."
    ],
    [
      "Visão no Escuro e Velocidade",
      "Você possui <b>Visão no Escuro de 18m</b> e sua velocidade base de caminhada é de <b>9m</b> (6 quadrados no grid)."
    ]
  ],
  "historiaTitulo": "A Coroa e o Espelho Quebrado",
  "historia": [
    "O Punho de Ferro de Eldovar:",
    "Fui criado para acreditar que a justiça não admite meias verdades. Quando assumi o governo das colônias de Eldovar como um jovem monarca, governei com punho de ferro e princípios inabaláveis: no meu primeiro ano, executei dois tiranos e lancei três nobres corruptos nas masmorras. Eu tinha o poder nas mãos e sabia usá-lo para proteger o meu povo — até o dia em que meus olhos ficaram cegos por uma humana chamada Kayla. Ela falava de uma terra distante chamada Zeyon e das criaturas que lá habitavam, e o meu maior erro foi enxergar apenas bondade onde havia ambição.",
    "O Espelho de Mirageh:",
    "Usando o acesso às nossas grandes bibliotecas, Kayla descobriu segredos sobre planos existenciais e insistiu para viajarmos até o deserto, rumo ao Grande Palácio de Mirageh. Lá, a máscara caiu: percebi que eu estava sendo usado apenas como chave para abrir portas proibidas. Diante de um espelho antigo que conectava dimensões, Kayla estabeleceu contato com uma entidade sombria do outro lado — uma voz calculista que, como uma serpente, sussurrava promessas de poder e tentava nos atrair para um plano chamado Mar Suspenso. Destruí o espelho com minhas próprias mãos e fomos expulsos do palácio. Nos anos seguintes, nosso laço apodreceu: enquanto eu falava em reinarmos juntos com honra, ela mergulhava em magias sombrias e chegou a matar o guarda que enviei para vigiá-la. Quando tentei impedi-la de ativar um segundo espelho, ela foi engolida pelo outro lado e desapareceu.",
    "A Bruxa Maeve e o Mar Astral:",
    "Anos depois, ela ressurgiu espalhando caos pelos vilarejos vizinhos. Fiquei diante dela e jurei que a mataria se não parasse — mas hesitei, e ela fugiu. Passei anos estudando magias dimensionais até que uma emissária de Zeyon, chamada Sarai, chegou a Eldovar caçando uma bruxa poderosa conhecida como Maeve. Investigamos juntos por meses até encurralar Kayla — agora transformada na própria Maeve, corrompida por poderes demoníacos e sombrios enquanto abria um portal. Lutamos lado a lado para matá-la, mas o colapso do ritual rompeu o espaço e me arremessou para o Mar Astral. Lá, diante de seres superiores e celestiais, fui dado como morto para o mundo mortal — mas recusei o descanso e selei um juramento absoluto: eu vou impedir Maeve custe o que custar. Recebi uma segunda chance e emergi em meio à penumbra eterna de Onur, durante os Ciclos do Eclipse, carregando um aviso claro: Maeve tornou-se poderosa demais para ser derrotada por um homem sozinho... mas eu não descansarei até encontrar um meio de reverter o erro que cometi e detê-la de uma vez por todas.",
    "Resumo da Jornada:<br>• Jovem monarca justo de Eldovar, traído por Kayla (a bruxa Maeve) através dos espelhos planares de Mirageh.<br>• Lutou ao lado da emissária Sarai contra Maeve; o colapso do ritual o lançou no Mar Astral.<br>• Selou um juramento diante dos celestiais para impedir Maeve custe o que custar e retornou em Onur durante o Eclipse."
  ],
  "personalidade": [
    [
      "Recurso: Autoridade da Coroa",
      "“Mesmo longe de Eldovar, sua postura nobre, seu porte marcial e seu conhecimento de etiquetas reais impõem respeito imediato a soldados, guardas e autoridades, abrindo portas em cortes e conselhos.”"
    ],
    [
      "Como ele é",
      "“Íntegro, severo e profundamente determinado. Lumier carrega a presença imponente de um soberano acostumado a liderar na linha de frente e tomar decisões difíceis sem hesitar. Após sua passagem pelo Mar Astral, sua antiga rigidez ganhou um propósito maior: proteger o mundo mortal contra qualquer invasão extraplanar.”"
    ],
    [
      "Hábito · Vigilância Constante",
      "Antes de entrar em qualquer recinto ou iniciar uma negociação, mantém a mão apoiada no punho de sua espada azulada enquanto observa as sombras e os cantos da sala em busca de anomalias planares.”"
    ],
    [
      "Ideal · Justiça Inabalável",
      "“O poder só tem valor quando serve como escudo para os inocentes e lâmina contra os corruptos — e todo erro grave exige redenção em atos, não em palavras.”"
    ],
    [
      "Defeito · Culpa pelo Passado",
      "“Carrega o peso de ter poupado Kayla quando teve a chance de detê-la no início; por isso, tende a assumir a linha de frente sozinho e arriscar a própria vida para que nenhum aliado pague pelo seu erro.”"
    ],
    [
      "Lema",
      "“Pela luz que vigia entre os planos, nenhuma sombra voltará a escapar da minha lâmina.”"
    ]
  ],
  "atributos": [
    {
      "sigla": "FOR",
      "nome": "Força",
      "valor": 20,
      "mod": 5,
      "sg": 5,
      "sgProf": false,
      "desc": "Potência marcial para golpes devastadores com espada e machado.",
      "pericias": [
        {
          "nome": "Atletismo",
          "bonus": 9,
          "desc": "Derrubar, agarrar, escalar e impor força física."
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
      "desc": "Agilidade, reflexos e defesa em vestes leves encantadas.",
      "pericias": [
        {
          "nome": "Acrobacias",
          "bonus": 2,
          "desc": "Manter-se em pé ou fazer acrobacias."
        },
        {
          "nome": "Furtividade",
          "bonus": 2,
          "desc": "Mover-se sem ser notado (sem penalidade de armadura pesada)."
        },
        {
          "nome": "Prestidigitação",
          "bonus": 2,
          "desc": "Truques de mão."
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
      "desc": "Saúde, vigor físico e testes de Concentração.",
      "pericias": []
    },
    {
      "sigla": "INT",
      "nome": "Inteligência",
      "valor": 10,
      "mod": 0,
      "sg": 0,
      "sgProf": false,
      "desc": "Raciocínio, estratégia e estudo planar.",
      "pericias": [
        {
          "nome": "Arcanismo",
          "bonus": 0,
          "desc": "Magias, espelhos dimensionais e planos de existência."
        },
        {
          "nome": "História",
          "bonus": 4,
          "desc": "Linhagens nobres, leis e eventos antigos."
        },
        {
          "nome": "Investigação",
          "bonus": 0,
          "desc": "Achar pistas ou deduzir como algo funciona."
        },
        {
          "nome": "Natureza",
          "bonus": 0,
          "desc": "Terreno, plantas e clima."
        },
        {
          "nome": "Religião",
          "bonus": 4,
          "desc": "Celestiais, demônios, rituais e símbolos sagrados."
        }
      ]
    },
    {
      "sigla": "SAB",
      "nome": "Sabedoria",
      "valor": 10,
      "mod": 0,
      "sg": 4,
      "sgProf": true,
      "desc": "Percepção, intuição e fortaleza espiritual.",
      "pericias": [
        {
          "nome": "Intuição",
          "bonus": 4,
          "desc": "Perceber mentiras, corrupção e segundas intenções."
        },
        {
"nome": "Lidar com Animais",
"bonus": 0,
"desc": "Cavalgar e acalmar montarias."
},
{
"nome": "Medicina",
"bonus": 0,
"desc": "Diagnosticar ferimentos e doenças."
},
{
"nome": "Percepção",
"bonus": 0,
"desc": "Notar o que passa despercebido."
},
{
"nome": "Sobrevivência",
"bonus": 0,
"desc": "Rastros e perigos naturais."
}
]
},
{
"sigla": "CAR",
"nome": "Carisma",
"valor": 18,
"mod": 4,
"sg": 8,
"sgProf": true,
"desc": "Liderança real, poder sagrado e Aura de Proteção do grupo.",
"pericias": [
{
"nome": "Atuação",
"bonus": 4,
"desc": "Discursos e presença."
},
{
"nome": "Enganação",
"bonus": 4,
"desc": "Ocultar intenções."
},
{
"nome": "Intimidação",
"bonus": 8,
"desc": "Impor a autoridade da coroa e da luz celestial."
},
{
"nome": "Persuasão",
"bonus": 8,
"desc": "Inspirar aliados e negociar com lideranças."
}
]
}
],
"talentos": [
[
"Talento · Nível 4",
[
[
"Incremento no Valor de Habilidade (+2 Força)",
"Seu treinamento marcial como monarca e guerreiro celestial elevou sua Força ao ápice (20), maximizando o acerto e o dano de todos os seus golpes."
]
]
],
[
"Talento · Nível 8",
[
[
"Incremento no Valor de Habilidade (+2 Carisma)",
"Sua convicção forjada no Mar Astral elevou seu Carisma para 18 (+4), aumentando a CD de suas magias para 16 e concedendo +4 em todos os testes de resistência para você e todos os aliados a até 3 metros!"
]
]
]
],
"habilidadesClasse": [
[
"Paladino · Nível 1 e 2",
[
[
"Cura pelas Mãos (45 Pontos de Vida)",
"Você possui uma reserva sagrada de 45 PV (5 × nível de Paladino, recuperada em Descanso Longo). Como Ação Bônus (PHB'24), você toca uma criatura e restaura qualquer quantidade de PV da reserva, ou gasta 5 PV para curar a condição Envenenado."
],
[
"Estilo de Luta: Defesa & Maestria de Arma (PHB'24)",
"• Estilo Defesa: Enquanto vestir suas vestes blindadas encantadas, ganha +1 na Classe de Armadura (elevando sua CA total com o Elmo Real para 18);<br>• Espada Longa(Sap — Enfraquecer): Ao acertar um inimigo, ele tem Desvantagem na próxima jogada de ataque que fizer antes do início do seu próximo turno;<br>• Machado de Guerra(Topple — Derrubar): Ao acertar uma criatura, ela faz teste de Constituição(CD 17) ou cai Caída(Prone) no chão(dando Vantagem para seus aliados atacarem!)."
],
[
"Destruição Divina (Divine Smite · PHB'24)",
"Você sempre tem Destruição Divina preparada e pode conjurá-la 1x por Descanso Longo sem gastar espaço de magia. Ao acertar um ataque corpo a corpo, use sua Ação Bônus para causar +2d8 de dano Radiante (+1d8 por círculo acima do 1º, e +1d8 extra se o alvo for Morto-Vivo ou Corruptor/Demônio!)."
]
]
],
[
"Paladino · Nível 3 · Juramento dos Vigilantes",
[
[
"Canalizar Divindade (2 Usos · Recupera 1 em Descanso Curto)",
"Você possui 2 cargas de Canalizar Divindade para proteger o mundo contra ameaças extraplanares:<br>• Vontade dos Vigilantes(Ação): Concede Vantagem nos testes de resistência de Inteligência, Sabedoria e Carisma para você e até 5 aliados a até 9m por 1 minuto(blindagem total contra Devoradores de Mentes e Maeve!);<br>• Expulsar o Extraplanar(Ação): Todas as Aberrações, Celestiais, Elementais, Feéricos e Corruptores(Demônios) a até 9m fazem teste de Sabedoria(CD 16) ou fogem apavorados por 1 minuto."
],
[
"Sentido Divino (Divine Sense · PHB'24)",
"Como Ação Bônus (gastando 1 Canalizar Divindade), você detecta a localização exata de qualquer Aberração, Celestial, Corruptor, Elemental, Feérico ou Morto-Vivo a até 18 metros por 10 minutos."
]
]
],
[
"Paladino · Nível 5, 6 e 7",
[
[
"Ataque Extra & Montaria Fiel (Nível 5)",
"• Ataque Extra: Você ataca duas vezes sempre que usa a Ação de Ataque;<br>• Montaria Fiel: Você sempre tem Convocar Montaria(Leão Astral) preparada e pode conjurá - la 1x / dia grátis sem gastar espaço de magia."
],
[
"Aura de Proteção (Nível 6 · Vital para o Grupo)",
"Enquanto você estiver consciente, você e todos os aliados a até 3 metros (2 quadrados) de você somam seu modificador de Carisma (+4) em TODOS os testes de resistência!"
],
[
"Aura do Sentinela (Nível 7 · Juramento dos Vigilantes)",
"Enquanto você estiver consciente, você e todos os aliados a até 3 metros (2 quadrados) de você somam seu Bônus de Proficiência (+4) nas rolagens de Iniciativa!"
]
]
],
[
"Paladino · Nível 9",
[
[
"Abjurar Inimigos (Abjure Foes · PHB'24)",
"Como uma Ação (gastando 1 Canalizar Divindade), você ergue seu símbolo celestial e escolhe até 4 criaturas (igual ao seu mod. de Carisma) a até 18m: elas fazem teste de Sabedoria (CD 16) ou ficam Amedrontadas e Atordoadas/Incapacitadas (podendo realizar apenas 1 ação ou movimento por turno) por 1 minuto!"
]
]
]
],
"usos": [
{
"id": "cur",
"nome": "Cura pelas Mãos (PV)",
"max": 45,
"curto": false
},
{
"id": "div",
"nome": "Canalizar Divindade",
"max": 2,
"curto": true
},
{
"id": "rev",
"nome": "Revelação Celestial (Asas)",
"max": 1,
"curto": false
},
{
"id": "smi",
"nome": "Destruição Divina (Grátis)",
"max": 1,
"curto": false
},
{
"id": "mon",
"nome": "Leão Astral (Grátis)",
"max": 1,
"curto": false
}
],
"magias": {
"lista": [
{
"nome": "Combo 1 · Julgamento Celestial (2 Golpes + Destruição + Asas)",
"circulo": 0,
"dominio": false,
"meta": "Explosão de Dano · Ação + Ação Bônus",
"texto": "Como você não usa escudo, empunha sua Espada Longa do Vigilante +1 com duas mãos para dano máximo:<br>• Preparação(Turno 1): Use Ação Bônus para ativar Revelação Celestial(Asas Radiantes) — ganha voo de 9m e soma + 4 de dano Radiante 1x por turno.<br>• Ataque Total: Desfira 2 golpes com duas mãos(+10 para acertar, 1d10 + 6 cada + impõe Desvantagem no próximo ataque do inimigo pela Maestria Sap).No acerto, use Ação Bônus para ativar Destruição Divina(+ 2d8 Radiante no 1º círculo, + 3d8 no 2º ou + 4d8 no 3º círculo — somando + 1d8 extra se for Demônio ou Morto - Vivo!).<br>• Dano Médio(3º Círculo vs.Demônio): 2d10 + 12(espada) + 5d8(Smite) + 4(Aasimar) = média de 49, 5 de dano em um turno enquanto protege todos ao redor com + 4 nas salvaguardas!"
},
{
"nome": "Combo 2 · Escudo do Esquadrão (Anti-Devorador de Mentes)",
"circulo": 0,
"dominio": false,
"meta": "Suporte Defensivo · Ação (Canalizar Divindade)",
"texto": "Quando o grupo enfrentar Devoradores de Mentes, Aberrações ou a bruxa Maeve:<br>• Use sua Ação(1 Canalizar Divindade) para ativar Vontade dos Vigilantes: você e seus aliados ganham Vantagem em todos os testes de Inteligência, Sabedoria e Carisma por 1 minuto — somado aos + 4 da sua Aura de Proteção, o grupo torna - se quase imune a controle mental!"
},
{
"nome": "Luz (Light · Truque Aasimar)",
"circulo": 0,
"dominio": false,
"meta": "Truque · Ação · 1 Hora",
"texto": "Toca sua espada azulada ou o Elmo Dourado e faz o objeto irradiar luz plena em 6 metros e penumbra em mais 6 metros, rasgando a escuridão dos Ciclos do Eclipse."
},
{
"nome": "Destruição Divina (Divine Smite)",
"circulo": 1,
"dominio": false,
"meta": "1º Círculo · Ação Bônus (Após Acertar Golpe)",
"texto": "Infunde sua lâmina com fogo celestial ao acertar um golpe corpo a corpo: causa +2d8 de dano Radiante (+1d8 por círculo acima do 1º, e +1d8 adicional contra Corruptores/Demônios ou Mortos-Vivos). Você tem 1 uso grátis por dia."
},
{
"nome": "Detectar o Bem e o Mal & Alarme (Juramento)",
"circulo": 1,
"dominio": true,
"meta": "1º Círculo · Sempre Preparadas (Vigilantes)",
"texto": "• Detectar o Bem e o Mal: Sente a presença exata de Aberrações, Celestiais, Corruptores, Elementais, Feéricos ou Mortos-Vivos a até 9m por 10 minutos.<br>• Alarme: Protege uma porta ou área de 6m contra invasores invisíveis ou planares durante os descansos."
},
{
"nome": "Bênção (Bless)",
"circulo": 1,
"dominio": false,
"meta": "1º Círculo · Ação · 1 Minuto (Concentração)",
"texto": "Abençoa você e até 2 aliados (ou até 3 aliados): todos somam +1d4 em todas as jogadas de ataque e testes de resistência por 1 minuto."
},
{
"nome": "Curar Ferimentos & Escudo da Fé",
"circulo": 1,
"dominio": false,
"meta": "1º Círculo · Cura / Defesa Rápida",
"texto": "• Curar Ferimentos (Ação): Restaura 2d8 + 4 (Carisma) PV ao tocar um aliado (PHB'24).<br>• Escudo da Fé(Ação Bônus): Concede + 2 na CA para você(subindo para 20!) ou para um aliado por 10 minutos(Concentração)."
},
{
"nome": "Convocar Montaria · Leão Astral (Find Steed)",
"circulo": 2,
"dominio": false,
"meta": "2º Círculo · Ação (1x/dia Grátis pela Classe)",
"texto": "Invoca um Leão Celestial do Mar Astral de pelagem prateada e juba dourada (tamanho Grande, CA 13, 35 PV, deslocamento 18m / 12 quadrados) até ser dispensado ou cair a 0 PV.<br>• Vínculo Sagrado: Você se comunica telepaticamente com ele a até 1, 5 km, e qualquer magia de alcance Pessoal que você conjurar(como Escudo da Fé) afeta você e o Leão ao mesmo tempo.<br>• Bênção Celestial(1x / Descanso Longo): O Leão usa a Ação Bônus dele para restaurar 2d8 + 2 PV em você ou nele mesmo."
},
{
"nome": "Raio Lunar & Ver o Invisível (Juramento)",
"circulo": 2,
"dominio": true,
"meta": "2º Círculo · Sempre Preparadas (Vigilantes)",
"texto": "• Raio Lunar (Moonbeam): Cria um feixe de luz prateada de 1,5m de raio que causa 2d10 Radiante (Constituição CD 16) e força metamorfos/criaturas alteradas a voltarem à forma real com desvantagem.<br>• Ver o Invisível: Enxerga criaturas e objetos invisíveis e vê até o Plano Etéreo por 1 hora."
},
{
"nome": "Restauração Menor & Auxílio (Aid)",
"circulo": 2,
"dominio": false,
"meta": "2º Círculo · Suporte e Limpeza de Condições",
"texto": "• Restauração Menor (Ação Bônus no PHB'24): Remove imediatamente Cego, Surdo, Paralisado ou Envenenado de um aliado.<br>• Auxílio(Aid): Aumenta o PV máximo e atual de até 3 aliados em + 5 PV por 8 horas(sem concentração!)."
},
{
"nome": "Contramágica (Counterspell · Juramento)",
"circulo": 3,
"dominio": true,
"meta": "3º Círculo · Reação · Sempre Preparada (Vigilantes)",
"texto": "Essencial na linha de frente contra Maeve: quando uma criatura a até 18m tentar conjurar uma magia, use sua Reação para interrompê-la (Constituição CD 16 ou a magia falha)."
},
{
"nome": "Dificultar Detecção (Nondetection · Juramento)",
"circulo": 3,
"dominio": true,
"meta": "3º Círculo · Sempre Preparada (Vigilantes)",
"texto": "Oculta você ou um aliado de qualquer magia de adivinhação ou leitura telepática de inimigos por 8 horas."
},
{
"nome": "Revivificar & Aura de Vitalidade",
"circulo": 3,
"dominio": false,
"meta": "3º Círculo · Salvamento do Grupo",
"texto": "• Revivificar (Ação): Toca um aliado que morreu há menos de 1 minuto e o traz de volta à vida com 1 PV.<br>• Aura de Vitalidade(1 Minuto, Concentração): Como Ação Bônus em cada turno, cura 2d6 PV em qualquer aliado a até 9 metros!"
}
],
"resumo": "Marque abaixo seus Espaços de Magia gastos (1º, 2º e 3º Círculos). Use a aba de Usos para controlar sua Cura pelas Mãos (45 PV) e Canalizar Divindade.",
"nomeCiclos": "Círculo",
"nomeEspacos": "Espaços de Magia",
"nomeRestantes": "Restantes",
"nomeRegra": "Ver Regras das Auras e Destruição Divina",
"filtroTodas": "Todas as Magias & Combos",
"filtroTruques": "Combos & Truques",
"filtroSub": "Juramento Vigilantes",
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
"regra": "Auras Permanentes do Lumier (Ativas enquanto estiver consciente):<br>• Aura de Proteção (3m): Você e todos os aliados ao redor ganham +4 em TODOS os testes de resistência.<br>• Aura do Sentinela (3m): Você e todos os aliados ao redor ganham +4 na Iniciativa."
},
"equipamentos": [
[
"Equipamentos de Combate",
[
[
"Itens Mágicos (Sintonizados)",
[
"Espada Longa do Vigilante +1 (Rara · Sintonização — Lâmina Celestial) • Descrição visual: Uma espada longa de lâmina azul-cobalto e guarda dourada com runas astrais que pulsam com energia celestial.",
"Efeito: Concede +1 nas jogadas de ataque e dano (+10 para acertar, 1d8 + 6 com uma mão ou 1d10 + 6 com duas mãos) e possui a Maestria Sap (impõe Desvantagem no próximo ataque do inimigo atingido).",
"Elmo da Coroa Dourada de Eldovar (Incomum · Sem Sintonização) • Descrição visual: Um elmo aberto em formato de coroa dourada entalhada que protege o rosto e emana autoridade celestial.",
"Efeito: Concede +1 na Classe de Armadura e Vantagem em testes contra ser Cego por luz intensa.",
]
],
[
"Vestes Blindadas (Sem Armadura Pesada)",
[
"Manto Real Encantado de Eldovar (Couro Batido +2) • Descrição visual: Manto longo azul-marinho com bordados dourados rúnicos e forro interno reforçado que permite liberdade total de movimento sem pesar.",
"Efeito: Concede CA 14 + Mod. Des (2) = 16 (somado ao +1 do Elmo Dourado e +1 do Estilo Defesa, sua CA total é 18 sem precisar de armadura pesada ou escudo).",
]
],
[
"Armas Secundárias",
[
"Machado de Guerra (Maestria: Topple) • Acerto: +9 | Dano: 1d8 + 5 cortante (1 mão) ou 1d10 + 5 (2 mãos). Ao acertar, força teste de Constituição (CD 17) ou derruba o alvo Caído (Prone).",
"5 Azagaias (Javelins) • Acerto: +9 | Dano: 1d6 + 5 perfurante | Alcance: 9m / 36m."
]
]
]
],
[
"Inventário e Itens Utilitários",
[
[
"Mochila de Explorador Real",
[
"Anel de sinete e pingente geométrico dourado com o selo da Casa Real de Eldovar",
"Poções de Cura - 2 unidades (Ação Bônus para beber, recupera 2d4 + 2 PV)",
"Símbolo sagrado celestial de prata e corda de seda (15 m)",
"Pederneira, saco de dormir e rações de viagem"
]
]
]
]
],
"dinheiro": 50,
"cidade": "Onur",
"combate": {
"ca": 18,
"prof": 4,
"iniciativa": 6,
"deslocamento": "9 m",
"cd": 16,
"bonusDano": 6,
"ataques": [
{
"nome": "Espada Longa +1",
"bonus": 10,
"icone": "⚔️"
},
{
"nome": "Machado de Guerra",
"bonus": 9,
"icone": "🪓"
},
{
"nome": "Azagaia",
"bonus": 9,
"icone": "🏹"
}
],
"comoFunciona": "C.A: Manto Encantado (14) + Mod. Des (2) + Elmo Dourado (1) + Estilo Defesa (1) = 18 (sobe para 20 com Escudo da Fé).<br>Iniciativa: Mod. Des (2) + Aura do Sentinela (+4) = +6 (para você e aliados a 3m).<br>Ataque Principal: Prof (4) + Mod. For (5) + Espada (+1) = +10.<br>• Dano Base: Espada Longa (1d8 com 1 mão / 1d10 com 2 mãos) + Mod. For (5) + Espada (+1) = 1d10 + 6.<br>Magia: Prof (4) + Mod. Car (4) = +8 | C.D: 8 + 4 + 4 = 16."
}
};

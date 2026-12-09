

const estadios = [
    // ==================== BRASIL ====================
    {
        nome: "Maracanã", regiao: "brasil", cidade: "Rio de Janeiro, Brasil",
        inauguracao: "16 de junho de 1950", clube: "Flamengo e Fluminense",
        pesquisa: "Maracana stadium Rio de Janeiro",
        historia: "Inaugurado para a Copa do Mundo de 1950, o Estádio Jornalista Mário Filho tornou-se um dos maiores símbolos do futebol mundial. Recebeu partidas históricas de clubes, seleções e competições internacionais. Passou por grandes reformas, especialmente para a Copa do Mundo de 2014 e os Jogos Olímpicos de 2016.",
        arquitetura: "Possui arquibancadas distribuídas em anéis, cobertura que protege grande parte dos espectadores e setores próximos ao gramado. Sua estrutura atual é resultado de diversas modernizações.",
        momentos: "Copa do Mundo de 1950, Copa do Mundo de 2014, Jogos Olímpicos de 2016 e o milésimo gol de Pelé.",
        curiosidade: "Seu nome oficial homenageia o jornalista esportivo Mário Filho.",
        fonte: "https://maracana.rio.br/"
    },
    {
        nome: "MorumBIS", regiao: "brasil", cidade: "São Paulo, Brasil",
        inauguracao: "2 de outubro de 1960", clube: "São Paulo FC",
        pesquisa: "MorumBIS Morumbi stadium Sao Paulo",
        historia: "O Estádio Cícero Pompeu de Toledo foi construído pelo São Paulo Futebol Clube e inaugurado em 1960. Tornou-se um dos principais palcos do futebol brasileiro, recebendo decisões nacionais, partidas internacionais e grandes eventos. Em 2024, passou a utilizar o nome comercial MorumBIS.",
        arquitetura: "Possui arquibancadas em diferentes níveis e uma estrutura de concreto de grande porte. O projeto original está associado ao arquiteto Vilanova Artigas.",
        momentos: "Finais nacionais, partidas internacionais, jogos da Seleção Brasileira e grandes shows.",
        curiosidade: "O nome oficial homenageia Cícero Pompeu de Toledo, dirigente importante para a construção do estádio.",
        fonte: "https://www.saopaulofc.net/"
    },
    {
        nome: "Neo Química Arena", regiao: "brasil", cidade: "São Paulo, Brasil",
        inauguracao: "10 de maio de 2014", clube: "Corinthians",
        pesquisa: "Neo Quimica Arena Corinthians Itaquera",
        historia: "Construída em Itaquera, a arena tornou-se a casa do Sport Club Corinthians Paulista. Recebeu partidas da Copa do Mundo de 2014, incluindo o jogo de abertura do torneio, e passou a ser um dos principais estádios do futebol brasileiro.",
        arquitetura: "Apresenta fachada moderna, cobertura e setores próximos ao campo. O projeto foi desenvolvido para oferecer boa visibilidade aos torcedores.",
        momentos: "Abertura da Copa do Mundo de 2014, partidas do Corinthians e jogos internacionais.",
        curiosidade: "Também ficou conhecida como Arena Corinthians e Itaquerão.",
        fonte: "https://www.neoquimicaarena.com.br/"
    },
    {
        nome: "Allianz Parque", regiao: "brasil", cidade: "São Paulo, Brasil",
        inauguracao: "19 de novembro de 2014", clube: "Palmeiras",
        pesquisa: "Allianz Parque Palmeiras stadium Sao Paulo",
        historia: "Construído no terreno do antigo Estádio Palestra Itália, o Allianz Parque tornou-se a casa do Palmeiras em 2014. Além das partidas de futebol, recebe grandes shows e eventos de entretenimento.",
        arquitetura: "Arena multiuso com cobertura, fachada moderna, camarotes e estrutura preparada para diferentes tipos de eventos.",
        momentos: "Decisões do Campeonato Brasileiro, Copa do Brasil, Libertadores e grandes apresentações musicais.",
        curiosidade: "Foi construído no mesmo local onde funcionava o histórico Palestra Itália.",
        fonte: "https://www.allianzparque.com.br/"
    },
    {
        nome: "Mineirão", regiao: "brasil", cidade: "Belo Horizonte, Brasil",
        inauguracao: "5 de setembro de 1965", clube: "Cruzeiro e outros mandantes",
        pesquisa: "Mineirao stadium Belo Horizonte Brazil",
        historia: "O Estádio Governador Magalhães Pinto foi inaugurado em 1965 e tornou-se um dos principais símbolos esportivos de Minas Gerais. Recebeu partidas de grandes competições e passou por uma ampla modernização antes da Copa do Mundo de 2014.",
        arquitetura: "Possui formato oval, cobertura de grande extensão e arquibancadas que circundam o campo. A reforma modernizou os acessos e os espaços internos.",
        momentos: "Copa das Confederações de 2013, Copa do Mundo de 2014 e grandes clássicos mineiros.",
        curiosidade: "É um dos principais cartões-postais esportivos de Belo Horizonte.",
        fonte: "https://www.mineirao.com.br/"
    },
    {
        nome: "Arena do Grêmio", regiao: "brasil", cidade: "Porto Alegre, Brasil",
        inauguracao: "8 de dezembro de 2012", clube: "Grêmio",
        pesquisa: "Arena do Gremio Porto Alegre stadium",
        historia: "Inaugurada em dezembro de 2012, substituiu o Estádio Olímpico Monumental como principal casa do Grêmio. Desde então, recebe partidas nacionais e internacionais do clube.",
        arquitetura: "Arena moderna com cobertura, arquibancadas em diferentes níveis e estrutura preparada para eventos esportivos e culturais.",
        momentos: "Partidas da Libertadores, Campeonato Brasileiro, Copa América de 2019 e clássicos gaúchos.",
        curiosidade: "Sua inauguração foi marcada por uma grande celebração da história gremista.",
        fonte: "https://gremio.net/"
    },
    {
        nome: "Beira-Rio", regiao: "brasil", cidade: "Porto Alegre, Brasil",
        inauguracao: "6 de abril de 1969", clube: "Internacional",
        pesquisa: "Estadio Beira Rio Internacional Porto Alegre",
        historia: "O Estádio José Pinheiro Borda, conhecido como Beira-Rio, foi construído com participação da comunidade colorada. É a casa do Internacional e passou por uma modernização importante para receber a Copa do Mundo de 2014.",
        arquitetura: "Possui arquibancadas distribuídas ao redor do campo e cobertura que envolve a estrutura, além de espaços internos modernizados.",
        momentos: "Copa do Mundo de 2014, partidas da Libertadores e clássicos Gre-Nal.",
        curiosidade: "Seu nome popular faz referência à localização próxima ao Guaíba.",
        fonte: "https://www.internacional.com.br/"
    },
    {
        nome: "Arena Fonte Nova", regiao: "brasil", cidade: "Salvador, Brasil",
        inauguracao: "7 de abril de 2013 (arena atual)", clube: "Bahia",
        pesquisa: "Arena Fonte Nova Salvador Bahia stadium",
        historia: "A arena atual foi construída no local do antigo Estádio Octávio Mangabeira, inaugurado em 1951. A nova estrutura recebeu partidas da Copa das Confederações de 2013 e da Copa do Mundo de 2014.",
        arquitetura: "Possui formato circular, cobertura característica e uma abertura em uma das extremidades. Foi projetada para receber futebol e grandes eventos.",
        momentos: "Copa das Confederações de 2013, Copa do Mundo de 2014 e grandes partidas do futebol baiano.",
        curiosidade: "O nome Fonte Nova preserva a ligação com a história esportiva de Salvador.",
        fonte: "https://www.arenafontenova.com.br/"
    },
    {
        nome: "Estádio Nilton Santos", regiao: "brasil", cidade: "Rio de Janeiro, Brasil",
        inauguracao: "30 de junho de 2007", clube: "Botafogo",
        pesquisa: "Estadio Nilton Santos Engenhao Botafogo Rio",
        historia: "Inaugurado como Estádio Olímpico João Havelange, ficou conhecido como Engenhão. Tornou-se a casa do Botafogo e recebeu eventos dos Jogos Pan-Americanos de 2007 e dos Jogos Olímpicos de 2016.",
        arquitetura: "Possui pista de atletismo ao redor do campo, arquibancadas em formato oval e cobertura metálica.",
        momentos: "Jogos Pan-Americanos de 2007, Jogos Olímpicos de 2016 e partidas do Botafogo.",
        curiosidade: "Recebeu o nome de Nilton Santos em homenagem ao histórico jogador do Botafogo e da Seleção Brasileira.",
        fonte: "https://www.botafogo.com.br/"
    },
    {
        nome: "Arena MRV", regiao: "brasil", cidade: "Belo Horizonte, Brasil",
        inauguracao: "2023", clube: "Atlético Mineiro",
        pesquisa: "Arena MRV Atletico Mineiro Belo Horizonte",
        historia: "Construída para ser a nova casa do Atlético Mineiro, a Arena MRV representa uma nova etapa na infraestrutura do clube. Foi inaugurada em 2023 e passou a receber partidas e eventos ligados ao Atlético.",
        arquitetura: "Arena contemporânea com cobertura, fachada moderna, camarotes e espaços destinados à experiência do torcedor.",
        momentos: "Inauguração em 2023 e primeiras temporadas do Atlético na nova casa.",
        curiosidade: "É o estádio próprio do Atlético Mineiro em Belo Horizonte.",
        fonte: "https://www.atletico.com.br/"
    },
    {
        nome: "Ligga Arena", regiao: "brasil", cidade: "Curitiba, Brasil",
        inauguracao: "24 de junho de 1999 (estrutura original)", clube: "Athletico Paranaense",
        pesquisa: "Ligga Arena Arena da Baixada Curitiba",
        historia: "Conhecida historicamente como Arena da Baixada, passou por reformas e modernizações importantes. Foi uma das sedes da Copa do Mundo de 2014 e é a casa do Athletico Paranaense.",
        arquitetura: "Possui cobertura retrátil e arquibancadas próximas ao campo. A estrutura permite a realização de partidas e eventos variados.",
        momentos: "Copa do Mundo de 2014, finais nacionais e jogos internacionais.",
        curiosidade: "Foi uma das primeiras arenas brasileiras a utilizar cobertura retrátil.",
        fonte: "https://www.athletico.com.br/"
    },

    // ==================== EUROPA ====================
    {
        nome: "Wembley Stadium", regiao: "europa", cidade: "Londres, Inglaterra",
        inauguracao: "2007 (estádio atual)", clube: "Seleção Inglesa",
        pesquisa: "Wembley Stadium London",
        historia: "O novo Wembley foi inaugurado em 2007, no mesmo local do antigo estádio, aberto em 1923. Tornou-se o principal palco das finais do futebol inglês e recebe grandes eventos esportivos e musicais.",
        arquitetura: "Sua característica mais reconhecível é o enorme arco que atravessa a estrutura e sustenta parte da cobertura.",
        momentos: "Final da Copa do Mundo de 1966 no antigo Wembley, finais da Champions League e partidas decisivas da seleção inglesa.",
        curiosidade: "O arco de Wembley tornou-se um dos símbolos arquitetônicos mais conhecidos do esporte.",
        fonte: "https://www.wembleystadium.com/"
    },
    {
        nome: "Santiago Bernabéu", regiao: "europa", cidade: "Madri, Espanha",
        inauguracao: "14 de dezembro de 1947", clube: "Real Madrid",
        pesquisa: "Santiago Bernabeu stadium Madrid",
        historia: "Casa do Real Madrid, foi inaugurado como Nuevo Estadio de Chamartín. Em 1955 recebeu o nome de Santiago Bernabéu. Passou por uma grande transformação estrutural e tecnológica nos últimos anos.",
        arquitetura: "A estrutura renovada conta com fachada metálica, cobertura retrátil, gramado retrátil e espaços preparados para diferentes eventos.",
        momentos: "Finais de competições europeias, Copa do Mundo de 1982 e inúmeras decisões do Real Madrid.",
        curiosidade: "O nome homenageia Santiago Bernabéu, presidente que marcou uma fase decisiva do clube.",
        fonte: "https://www.realmadrid.com/"
    },
    {
        nome: "Allianz Arena", regiao: "europa", cidade: "Munique, Alemanha",
        inauguracao: "30 de maio de 2005", clube: "Bayern de Munique",
        pesquisa: "Allianz Arena Munich stadium",
        historia: "Inaugurada em 2005, tornou-se a casa do Bayern de Munique e recebeu partidas da Copa do Mundo de 2006. É uma das arenas mais reconhecidas do futebol europeu.",
        arquitetura: "Sua fachada é composta por painéis que podem ser iluminados em diferentes cores, criando uma aparência marcante.",
        momentos: "Copa do Mundo de 2006, finais europeias e partidas importantes do futebol alemão.",
        curiosidade: "A iluminação externa pode assumir diferentes cores durante os eventos.",
        fonte: "https://allianz-arena.com/"
    },
    {
        nome: "La Bombonera", regiao: "america-sul", cidade: "Buenos Aires, Argentina",
        inauguracao: "25 de maio de 1940", clube: "Boca Juniors",
        pesquisa: "La Bombonera Boca Juniors stadium",
        historia: "O Estádio Alberto J. Armando é a casa do Boca Juniors e um dos locais mais emblemáticos do futebol argentino. Sua história está ligada às conquistas do clube e à intensa relação entre os torcedores e o estádio.",
        arquitetura: "Possui formato incomum, com uma das arquibancadas bastante verticalizada, aproximando o público do campo.",
        momentos: "Decisões do futebol argentino e partidas históricas da Copa Libertadores.",
        curiosidade: "O apelido La Bombonera está relacionado ao formato que lembra uma caixa de bombons.",
        fonte: "https://www.bocajuniors.com.ar/"
    },
    {
        nome: "San Siro", regiao: "europa", cidade: "Milão, Itália",
        inauguracao: "19 de setembro de 1926", clube: "AC Milan e Inter de Milão",
        pesquisa: "San Siro Giuseppe Meazza stadium Milan",
        historia: "Inaugurado em 1926, tornou-se um dos principais palcos do futebol italiano. É historicamente associado ao AC Milan e à Internazionale, dois dos maiores clubes da cidade.",
        arquitetura: "Conhecido por suas torres externas, rampas de acesso e arquibancadas distribuídas em diferentes níveis.",
        momentos: "Copas do Mundo de 1934 e 1990 e grandes jogos de competições europeias.",
        curiosidade: "Seu nome oficial é Stadio Giuseppe Meazza, embora San Siro continue amplamente utilizado.",
        fonte: "https://www.acmilan.com/en/club/venues/san-siro"
    },
    {
        nome: "Old Trafford", regiao: "europa", cidade: "Manchester, Inglaterra",
        inauguracao: "19 de fevereiro de 1910", clube: "Manchester United",
        pesquisa: "Old Trafford Manchester United stadium",
        historia: "É a casa histórica do Manchester United desde 1910. Sofreu danos durante a Segunda Guerra Mundial e passou por reconstruções, ampliações e modernizações ao longo das décadas.",
        arquitetura: "Possui arquibancadas distribuídas em vários setores, cobertura e estrutura ampliada em diferentes fases.",
        momentos: "Copa do Mundo de 1966, Eurocopa de 1996 e partidas históricas do Manchester United.",
        curiosidade: "É conhecido pelo apelido de Teatro dos Sonhos.",
        fonte: "https://www.manutd.com/"
    },
    {
        nome: "Anfield", regiao: "europa", cidade: "Liverpool, Inglaterra",
        inauguracao: "1884", clube: "Liverpool FC",
        pesquisa: "Anfield Liverpool football stadium",
        historia: "Inaugurado em 1884, passou a ser a casa do Liverpool Football Club em 1892. Tornou-se um dos estádios mais tradicionais do futebol inglês.",
        arquitetura: "Possui arquibancadas próximas ao gramado e setores ampliados ao longo do tempo. A arquibancada The Kop é uma das áreas mais conhecidas.",
        momentos: "Partidas históricas do Liverpool em competições nacionais e europeias.",
        curiosidade: "A canção You'll Never Walk Alone está profundamente associada à identidade dos torcedores do clube.",
        fonte: "https://www.liverpoolfc.com/"
    },
    {
        nome: "Spotify Camp Nou", regiao: "europa", cidade: "Barcelona, Espanha",
        inauguracao: "24 de setembro de 1957", clube: "FC Barcelona",
        pesquisa: "Spotify Camp Nou Barcelona stadium",
        historia: "Inaugurado em 1957, tornou-se a casa do FC Barcelona. Sua construção representou uma nova fase de expansão do clube. O complexo passou por um amplo projeto de modernização.",
        arquitetura: "Foi concebido com arquibancadas distribuídas em grandes níveis ao redor do gramado. O projeto de renovação busca modernizar a cobertura e os espaços internos.",
        momentos: "Jogos históricos do Barcelona, Copa do Mundo de 1982 e grandes noites da Champions League.",
        curiosidade: "O primeiro gol da história do Camp Nou foi marcado por Eulogio Martínez.",
        fonte: "https://www.fcbarcelona.com/"
    },
    {
        nome: "Signal Iduna Park", regiao: "europa", cidade: "Dortmund, Alemanha",
        inauguracao: "2 de abril de 1974", clube: "Borussia Dortmund",
        pesquisa: "Signal Iduna Park Borussia Dortmund stadium",
        historia: "Conhecido anteriormente como Westfalenstadion, foi inaugurado em 1974. É a casa do Borussia Dortmund e recebeu partidas das Copas do Mundo de 1974 e 2006.",
        arquitetura: "É reconhecido por suas arquibancadas imponentes e pela cobertura que envolve o estádio.",
        momentos: "Copas do Mundo de 1974 e 2006 e partidas históricas do Dortmund na Champions League.",
        curiosidade: "A arquibancada sul, chamada Südtribüne, é conhecida como Muralha Amarela.",
        fonte: "https://www.bvb.de/"
    },
    {
        nome: "Emirates Stadium", regiao: "europa", cidade: "Londres, Inglaterra",
        inauguracao: "22 de julho de 2006", clube: "Arsenal",
        pesquisa: "Emirates Stadium Arsenal London",
        historia: "Inaugurado em 2006, passou a ser a casa do Arsenal, substituindo o histórico Highbury. A construção marcou uma nova etapa para o clube.",
        arquitetura: "Possui arquibancadas em quatro grandes setores e cobertura que envolve o público, com boa visibilidade do campo.",
        momentos: "Partidas da Premier League, competições europeias e grandes confrontos do Arsenal.",
        curiosidade: "Foi construído próximo ao antigo Highbury, no norte de Londres.",
        fonte: "https://www.arsenal.com/emirates-stadium"
    },
    {
        nome: "Estádio de France", regiao: "europa", cidade: "Saint-Denis, França",
        inauguracao: "28 de janeiro de 1998", clube: "Seleção Francesa e eventos",
        pesquisa: "Stade de France Paris stadium",
        historia: "Construído para receber a Copa do Mundo de 1998, tornou-se um dos principais espaços esportivos da França. Recebe jogos da seleção francesa e grandes eventos de diferentes modalidades.",
        arquitetura: "Sua estrutura possui cobertura elíptica de grande porte, arquibancadas amplas e configuração multiuso.",
        momentos: "Final da Copa do Mundo de 1998, final da Champions League de 2022 e grandes eventos esportivos.",
        curiosidade: "Foi o palco da conquista da primeira Copa do Mundo da seleção francesa, em 1998.",
        fonte: "https://www.stadefrance.com/"
    },
    {
        nome: "Estádio da Luz", regiao: "europa", cidade: "Lisboa, Portugal",
        inauguracao: "25 de outubro de 2003", clube: "Benfica",
        pesquisa: "Estadio da Luz Benfica Lisbon",
        historia: "O atual Estádio da Luz foi inaugurado em 2003 e é a casa do Sport Lisboa e Benfica. Substituiu o antigo estádio do clube, aberto em 1954.",
        arquitetura: "Sua cobertura translúcida é sustentada por estruturas curvas que permitem a entrada de luz natural.",
        momentos: "Euro 2004, final da Champions League de 2014 e grandes partidas do Benfica.",
        curiosidade: "É conhecido pelos torcedores como Catedral.",
        fonte: "https://www.slbenfica.pt/"
    },
    {
        nome: "Parc des Princes", regiao: "europa", cidade: "Paris, França",
        inauguracao: "4 de junho de 1972 (estrutura atual)", clube: "Paris Saint-Germain",
        pesquisa: "Parc des Princes Paris PSG stadium",
        historia: "A história do local começou no século XIX como velódromo. A estrutura atual foi inaugurada em 1972 e tornou-se a casa do Paris Saint-Germain em 1974.",
        arquitetura: "Projetado por Roger Taillibert, destaca-se pelas linhas curvas, arquibancadas suspensas em concreto e cobertura marcante.",
        momentos: "Partidas da seleção francesa, finais nacionais e grandes jogos do PSG.",
        curiosidade: "Antes de ser associado principalmente ao futebol, o local teve importância para o ciclismo francês.",
        fonte: "https://www.psg.fr/"
    },
    {
        nome: "Johan Cruijff ArenA", regiao: "europa", cidade: "Amsterdã, Países Baixos",
        inauguracao: "14 de agosto de 1996", clube: "Ajax",
        pesquisa: "Johan Cruijff Arena Amsterdam Ajax",
        historia: "Inaugurada como Amsterdam ArenA, tornou-se a casa do Ajax. Em 2018 recebeu o nome Johan Cruijff ArenA, homenageando um dos maiores nomes do futebol holandês.",
        arquitetura: "É reconhecida pela cobertura retrátil, que permite adaptar o estádio a diferentes condições e eventos.",
        momentos: "Partidas do Ajax, jogos da seleção dos Países Baixos e eventos do futebol europeu.",
        curiosidade: "O nome homenageia Johan Cruyff, jogador e treinador ligado à história do Ajax.",
        fonte: "https://www.johancruijffarena.nl/"
    },
    {
        nome: "Celtic Park", regiao: "europa", cidade: "Glasgow, Escócia",
        inauguracao: "1892", clube: "Celtic FC",
        pesquisa: "Celtic Park Glasgow stadium",
        historia: "Inaugurado em 1892, é a casa do Celtic Football Club. Passou por reformas e ampliações, mantendo sua importância na cultura esportiva de Glasgow.",
        arquitetura: "Possui arquibancadas próximas ao gramado e estrutura modernizada para oferecer melhores condições ao público.",
        momentos: "Partidas históricas do Celtic, jogos europeus e clássicos do futebol escocês.",
        curiosidade: "É frequentemente chamado pelos torcedores de Paradise.",
        fonte: "https://www.celticfc.com/"
    },
    {
        nome: "Tottenham Hotspur Stadium", regiao: "europa", cidade: "Londres, Inglaterra",
        inauguracao: "3 de abril de 2019", clube: "Tottenham Hotspur",
        pesquisa: "Tottenham Hotspur Stadium London",
        historia: "Inaugurado em 2019, substituiu White Hart Lane como casa do Tottenham. Foi desenvolvido como uma arena moderna para futebol e outros grandes eventos.",
        arquitetura: "Possui uma arquibancada sul de nível único, cobertura moderna e gramado retrátil que permite receber diferentes modalidades.",
        momentos: "Partidas da Premier League, jogos internacionais e eventos de futebol americano.",
        curiosidade: "Seu gramado retrátil permite alternar entre o campo de futebol e uma superfície utilizada em outros eventos.",
        fonte: "https://www.tottenhamhotspur.com/the-stadium"
    },
    {
        nome: "Estádio do Dragão", regiao: "europa", cidade: "Porto, Portugal",
        inauguracao: "16 de novembro de 2003", clube: "FC Porto",
        pesquisa: "Estadio do Dragao FC Porto",
        historia: "Inaugurado em 2003, tornou-se a casa do FC Porto e substituiu o antigo Estádio das Antas. Sua construção acompanhou a preparação de Portugal para receber o Euro 2004.",
        arquitetura: "Projetado por Manuel Salgado, possui estrutura moderna e cobertura sobre as arquibancadas.",
        momentos: "Euro 2004, partidas da Champions League e decisões do futebol português.",
        curiosidade: "A inauguração ocorreu com um amistoso entre FC Porto e Barcelona.",
        fonte: "https://www.fcporto.pt/"
    },

    // ==================== AMÉRICA DO SUL ====================
    {
        nome: "Estadio Monumental", regiao: "america-sul", cidade: "Buenos Aires, Argentina",
        inauguracao: "26 de maio de 1938", clube: "River Plate",
        pesquisa: "Estadio Monumental River Plate Buenos Aires",
        historia: "Casa do River Plate, foi inaugurado em 1938 e passou por ampliações e modernizações. É um dos principais palcos do futebol argentino e recebeu grandes eventos da seleção nacional.",
        arquitetura: "Possui arquibancadas amplas ao redor do campo e setores modernizados em reformas recentes.",
        momentos: "Final da Copa do Mundo de 1978 e partidas importantes da seleção argentina e do River Plate.",
        curiosidade: "É conhecido como Monumental e está localizado no bairro de Núñez.",
        fonte: "https://www.cariverplate.com.ar/"
    },
    {
        nome: "Estadio Centenario", regiao: "america-sul", cidade: "Montevidéu, Uruguai",
        inauguracao: "1930", clube: "Seleção Uruguaia e clubes locais",
        pesquisa: "Estadio Centenario Montevideo Uruguay",
        historia: "Construído para receber a primeira Copa do Mundo, realizada no Uruguai em 1930. Ocupa um lugar especial na história do futebol por ter recebido a primeira final de uma Copa do Mundo.",
        arquitetura: "Projetado pelo arquiteto Juan Antonio Scasso, foi construído em poucos meses para atender à realização do Mundial de 1930.",
        momentos: "Primeira Copa do Mundo e final entre Uruguai e Argentina, em 1930.",
        curiosidade: "Em 1983, foi declarado pela FIFA Monumento Histórico do Futebol Mundial.",
        fonte: "https://www.estadiocentenario.uy/"
    },
    {
        nome: "Estadio ueno Defensores del Chaco", regiao: "america-sul", cidade: "Assunção, Paraguai",
        inauguracao: "4 de novembro de 1917", clube: "Seleção Paraguaia",
        pesquisa: "Estadio Defensores del Chaco Asuncion",
        historia: "Um dos estádios mais tradicionais do Paraguai. Foi inaugurado com o nome Stadium de Sajonia e tornou-se um dos principais palcos da seleção nacional.",
        arquitetura: "Estádio de formato oval, com arquibancadas ao redor do campo e diversas reformas ao longo de sua história.",
        momentos: "Partidas históricas da seleção paraguaia e competições sul-americanas.",
        curiosidade: "Seu primeiro nome fazia referência ao bairro Sajonia, onde está localizado.",
        fonte: "https://www.apf.org.py/"
    },
    {
        nome: "Estadio Nacional Julio Martínez Prádanos", regiao: "america-sul", cidade: "Santiago, Chile",
        inauguracao: "3 de dezembro de 1938", clube: "Seleção Chilena e clubes locais",
        pesquisa: "Estadio Nacional Julio Martinez Pradanos Santiago Chile",
        historia: "Inaugurado em 1938, é um dos principais espaços esportivos do Chile. Recebeu partidas da Copa do Mundo de 1962, incluindo a disputa pelo terceiro lugar.",
        arquitetura: "Complexo esportivo com estádio de futebol, pista de atletismo e estruturas para diferentes modalidades.",
        momentos: "Copa do Mundo de 1962 e competições continentais.",
        curiosidade: "Recebeu o nome do jornalista esportivo Julio Martínez Prádanos em 2008.",
        fonte: "https://www.chilepatrimonios.gob.cl/"
    },
    {
        nome: "Estadio Atanasio Girardot", regiao: "america-sul", cidade: "Medellín, Colômbia",
        inauguracao: "19 de março de 1953", clube: "Atlético Nacional e Independiente Medellín",
        pesquisa: "Estadio Atanasio Girardot Medellin Colombia",
        historia: "Inaugurado em 1953, tornou-se um dos principais centros esportivos de Medellín. É utilizado por clubes tradicionais da cidade e recebe partidas importantes do futebol colombiano.",
        arquitetura: "Faz parte de um complexo esportivo que reúne diferentes instalações. Sua estrutura recebeu melhorias para grandes competições.",
        momentos: "Copa América de 2001, Jogos Sul-Americanos de 2010 e Mundial Sub-20 de 2011.",
        curiosidade: "Seu nome homenageia Atanasio Girardot, personagem histórico ligado à independência sul-americana.",
        fonte: "https://dimayor.com.co/"
    },
    {
        nome: "Estadio Metropolitano Roberto Meléndez", regiao: "america-sul", cidade: "Barranquilla, Colômbia",
        inauguracao: "11 de maio de 1986", clube: "Seleção Colombiana e Junior",
        pesquisa: "Estadio Metropolitano Roberto Melendez Barranquilla",
        historia: "Inaugurado em 1986, foi construído para ampliar a estrutura esportiva de Barranquilla. Tornou-se um dos principais palcos da seleção colombiana nas Eliminatórias.",
        arquitetura: "Estádio de grande porte, com arquibancadas ao redor do gramado e instalações modernizadas.",
        momentos: "Copa América de 2001, Mundial Sub-20 de 2011 e Eliminatórias Sul-Americanas.",
        curiosidade: "É conhecido popularmente como El Metro.",
        fonte: "https://dimayor.com.co/"
    },
    {
        nome: "Estadio Monumental de Lima", regiao: "america-sul", cidade: "Lima, Peru",
        inauguracao: "2 de julho de 2000", clube: "Universitario de Deportes",
        pesquisa: "Estadio Monumental U Lima Peru",
        historia: "É um dos maiores estádios do Peru e pertence ao Universitario de Deportes. Foi construído para receber grandes partidas do futebol peruano.",
        arquitetura: "Possui arquibancadas amplas, setores distribuídos ao redor do gramado e estrutura de grande capacidade.",
        momentos: "Final da Copa Libertadores de 2019.",
        curiosidade: "Também é conhecido como Monumental de Ate, por estar localizado nesse distrito de Lima.",
        fonte: "https://www.conmebol.com/"
    },
    {
        nome: "Estadio Rodrigo Paz Delgado", regiao: "america-sul", cidade: "Quito, Equador",
        inauguracao: "6 de março de 1997", clube: "LDU Quito",
        pesquisa: "Estadio Rodrigo Paz Delgado Liga de Quito",
        historia: "É a casa da Liga Deportiva Universitaria de Quito. Recebeu partidas históricas do clube e da seleção equatoriana.",
        arquitetura: "Estádio de grande porte situado em Quito, com arquibancadas próximas ao campo.",
        momentos: "Final da Copa Libertadores de 2008 e final da Copa Sul-Americana de 2019.",
        curiosidade: "Também é conhecido como Casa Blanca.",
        fonte: "https://www.ldu.com.ec/"
    },
    {
        nome: "Estadio Monumental Banco Pichincha", regiao: "america-sul", cidade: "Guayaquil, Equador",
        inauguracao: "27 de dezembro de 1987", clube: "Barcelona Sporting Club",
        pesquisa: "Estadio Monumental Banco Pichincha Barcelona SC",
        historia: "É a casa do Barcelona Sporting Club e um dos estádios mais conhecidos do Equador. Recebeu grandes partidas nacionais e internacionais.",
        arquitetura: "Possui arquibancadas distribuídas em diferentes setores e estrutura preparada para grandes públicos.",
        momentos: "Finais da Copa Libertadores, incluindo a decisão de 2022.",
        curiosidade: "É frequentemente chamado de Monumental de Guayaquil.",
        fonte: "https://www.barcelonasc.com.ec/"
    },
    {
        nome: "Estadio Hernando Siles", regiao: "america-sul", cidade: "La Paz, Bolívia",
        inauguracao: "16 de janeiro de 1930", clube: "Seleção Boliviana e clubes locais",
        pesquisa: "Estadio Hernando Siles La Paz Bolivia",
        historia: "É um dos estádios mais tradicionais da Bolívia e recebe partidas da seleção nacional e de clubes importantes de La Paz.",
        arquitetura: "Estádio de grande porte localizado em uma região de elevada altitude.",
        momentos: "Copa América de 1997 e jogos das Eliminatórias para a Copa do Mundo.",
        curiosidade: "Está situado a mais de 3.500 metros acima do nível do mar.",
        fonte: "https://www.fbf.com.bo/"
    },
    {
        nome: "Estadio Campeón del Siglo", regiao: "america-sul", cidade: "Montevidéu, Uruguai",
        inauguracao: "28 de março de 2016", clube: "Peñarol",
        pesquisa: "Estadio Campeon del Siglo Penarol Uruguay",
        historia: "É a casa do Club Atlético Peñarol. Foi construído para oferecer ao clube um estádio próprio e moderno.",
        arquitetura: "Projeto moderno, com arquibancadas próximas ao campo e identidade visual ligada ao Peñarol.",
        momentos: "Partidas do Campeonato Uruguaio e de competições continentais.",
        curiosidade: "Seu nome faz referência à tradição e à história do Peñarol no futebol sul-americano.",
        fonte: "https://www.xn--pearol-xwa.org/"
    },
    {
        nome: "Estadio José Amalfitani", regiao: "america-sul", cidade: "Buenos Aires, Argentina",
        inauguracao: "22 de abril de 1951", clube: "Vélez Sarsfield",
        pesquisa: "Estadio Jose Amalfitani Velez Sarsfield",
        historia: "É a casa do Vélez Sarsfield e um dos estádios tradicionais de Buenos Aires. Recebeu grandes partidas do futebol argentino e internacional.",
        arquitetura: "Possui arquibancadas em diferentes níveis e estrutura adaptada para grandes eventos esportivos.",
        momentos: "Partidas da Copa do Mundo de 1978 e jogos internacionais.",
        curiosidade: "É popularmente conhecido como El Fortín.",
        fonte: "https://www.velez.com.ar/"
    },
    {
        nome: "Estadio Gigante de Arroyito", regiao: "america-sul", cidade: "Rosário, Argentina",
        inauguracao: "14 de novembro de 1926", clube: "Rosario Central",
        pesquisa: "Estadio Gigante de Arroyito Rosario Central",
        historia: "É o estádio do Rosario Central e um dos locais mais tradicionais do futebol argentino. Recebe partidas do clube e grandes confrontos nacionais.",
        arquitetura: "Estádio com arquibancadas próximas ao gramado e setores distribuídos ao redor do campo.",
        momentos: "Partidas da Copa do Mundo de 1978 e jogos da seleção argentina.",
        curiosidade: "Seu nome popular faz referência ao bairro Arroyito, onde está localizado.",
        fonte: "https://www.rosariocentral.com/"
    },
    {
        nome: "Estadio Monumental de Maturín", regiao: "america-sul", cidade: "Maturín, Venezuela",
        inauguracao: "24 de junho de 2007", clube: "Seleção Venezuelana",
        pesquisa: "Estadio Monumental de Maturin Venezuela",
        historia: "Construído para receber partidas da Copa América de 2007, tornou-se um dos principais estádios da Venezuela.",
        arquitetura: "Possui estrutura ampla e arquibancadas distribuídas em diferentes setores.",
        momentos: "Copa América de 2007 e jogos das Eliminatórias Sul-Americanas.",
        curiosidade: "É um dos estádios de maior capacidade da Venezuela.",
        fonte: "https://www.fvf.com.ve/"
    },

    // ==================== AMÉRICA DO NORTE ====================
    {
        nome: "Estadio Azteca", regiao: "america-norte", cidade: "Cidade do México, México",
        inauguracao: "29 de maio de 1966", clube: "Club América e Seleção Mexicana",
        pesquisa: "Estadio Azteca Mexico City",
        historia: "Inaugurado em 1966, recebeu as Copas do Mundo de 1970 e 1986. É um dos estádios mais conhecidos do futebol mundial e palco de partidas históricas.",
        arquitetura: "Possui arquibancadas de grande porte e estrutura projetada para oferecer visibilidade a partir de diferentes setores.",
        momentos: "Copas do Mundo de 1970 e 1986, incluindo partidas históricas protagonizadas por Pelé e Diego Maradona.",
        curiosidade: "Foi o estádio das finais das Copas do Mundo de 1970 e 1986.",
        fonte: "https://www.estadiobanorte.com.mx/"
    },
    {
        nome: "Estadio BBVA", regiao: "america-norte", cidade: "Guadalupe, México",
        inauguracao: "2 de agosto de 2015", clube: "Monterrey",
        pesquisa: "Estadio BBVA Monterrey Mexico",
        historia: "Casa do Club de Fútbol Monterrey, foi inaugurado em 2015 e tornou-se uma das arenas modernas do futebol mexicano.",
        arquitetura: "Projeto contemporâneo com fachada metálica e vista panorâmica das montanhas da região.",
        momentos: "Partidas do futebol mexicano e jogos internacionais.",
        curiosidade: "É conhecido popularmente como El Gigante de Acero.",
        fonte: "https://www.rayados.com/"
    },
    {
        nome: "Estadio Akron", regiao: "america-norte", cidade: "Zapopan, México",
        inauguracao: "30 de julho de 2010", clube: "Chivas Guadalajara",
        pesquisa: "Estadio Akron Guadalajara Chivas",
        historia: "É a casa do Club Deportivo Guadalajara, conhecido como Chivas. Foi construído para oferecer uma arena moderna ao clube.",
        arquitetura: "Sua cobertura e formato externo lembram um vulcão, com áreas verdes ao redor do estádio.",
        momentos: "Jogos dos Jogos Pan-Americanos de 2011 e partidas internacionais.",
        curiosidade: "Seu projeto arquitetônico é um dos mais reconhecidos do futebol mexicano.",
        fonte: "https://www.chivasdecorazon.com.mx/"
    },
    {
        nome: "Estadio Olímpico Universitario", regiao: "america-norte", cidade: "Cidade do México, México",
        inauguracao: "20 de novembro de 1952", clube: "Pumas UNAM",
        pesquisa: "Estadio Olimpico Universitario Mexico UNAM",
        historia: "Localizado na Universidade Nacional Autônoma do México, é um importante patrimônio esportivo e arquitetônico do país.",
        arquitetura: "Foi projetado com integração à paisagem e elementos artísticos associados à arquitetura mexicana.",
        momentos: "Jogos Olímpicos de 1968 e partidas da Copa do Mundo de 1986.",
        curiosidade: "Integra o conjunto da Cidade Universitária reconhecido como Patrimônio Mundial da UNESCO.",
        fonte: "https://www.unam.mx/"
    },
    {
        nome: "BMO Field", regiao: "america-norte", cidade: "Toronto, Canadá",
        inauguracao: "28 de abril de 2007", clube: "Toronto FC",
        pesquisa: "BMO Field Toronto Canada",
        historia: "É uma das principais arenas esportivas do Canadá e casa do Toronto FC. Também recebe partidas de futebol e eventos internacionais.",
        arquitetura: "Estádio aberto, com arquibancadas próximas ao campo e cobertura em setores específicos.",
        momentos: "Partidas internacionais e eventos esportivos realizados em Toronto.",
        curiosidade: "É uma das principais arenas de futebol do Canadá.",
        fonte: "https://www.bmofield.com/"
    },
    {
        nome: "BC Place", regiao: "america-norte", cidade: "Vancouver, Canadá",
        inauguracao: "19 de junho de 1983", clube: "Vancouver Whitecaps e eventos",
        pesquisa: "BC Place Vancouver Canada stadium",
        historia: "É um dos principais estádios do Canadá e recebe partidas de futebol, futebol canadense e grandes eventos.",
        arquitetura: "Sua cobertura retrátil e estrutura moderna são características marcantes.",
        momentos: "Final da Copa do Mundo Feminina de 2015 e eventos esportivos internacionais.",
        curiosidade: "Foi palco da final da Copa do Mundo Feminina de 2015.",
        fonte: "https://www.bcplace.com/"
    },
    {
        nome: "Rose Bowl", regiao: "america-norte", cidade: "Pasadena, Estados Unidos",
        inauguracao: "1º de janeiro de 1923", clube: "Eventos esportivos",
        pesquisa: "Rose Bowl Stadium Pasadena California",
        historia: "É um estádio histórico dos Estados Unidos, conhecido por receber grandes partidas de futebol americano e futebol internacional.",
        arquitetura: "Possui formato tradicional de arena aberta, com arquibancadas amplas e capacidade para grandes públicos.",
        momentos: "Final da Copa do Mundo de 1994 e final da Copa do Mundo Feminina de 1999.",
        curiosidade: "É considerado um dos estádios mais históricos do esporte norte-americano.",
        fonte: "https://rosebowlstadium.com/"
    },
    {
        nome: "MetLife Stadium", regiao: "america-norte", cidade: "East Rutherford, Estados Unidos",
        inauguracao: "10 de abril de 2010", clube: "New York Giants e New York Jets",
        pesquisa: "MetLife Stadium New Jersey",
        historia: "É uma grande arena esportiva da região de Nova York e recebe partidas da NFL e grandes eventos internacionais.",
        arquitetura: "Estádio moderno, com estrutura externa metálica e instalações preparadas para eventos de grande porte.",
        momentos: "Grandes eventos esportivos e a final da Copa do Mundo FIFA de 2026.",
        curiosidade: "Está localizado em Nova Jersey, próximo à cidade de Nova York.",
        fonte: "https://www.metlifestadium.com/"
    },
    {
        nome: "Mercedes-Benz Stadium", regiao: "america-norte", cidade: "Atlanta, Estados Unidos",
        inauguracao: "26 de agosto de 2017", clube: "Atlanta United e Atlanta Falcons",
        pesquisa: "Mercedes Benz Stadium Atlanta",
        historia: "É uma das arenas mais modernas dos Estados Unidos e casa do Atlanta United FC e do Atlanta Falcons.",
        arquitetura: "Sua cobertura retrátil possui painéis que se movimentam como a abertura de uma câmera.",
        momentos: "Partidas da MLS, NFL e grandes eventos internacionais.",
        curiosidade: "O estádio possui um painel de vídeo circular de grandes dimensões ao redor da cobertura.",
        fonte: "https://www.mercedesbenzstadium.com/"
    },

    // ==================== ÁSIA ====================
    {
        nome: "Lusail Stadium", regiao: "asia", cidade: "Lusail, Catar",
        inauguracao: "2021", clube: "Eventos e seleção do Catar",
        pesquisa: "Lusail Stadium Qatar",
        historia: "Construído para a Copa do Mundo de 2022, tornou-se um dos principais estádios do torneio. Sua construção integrou o desenvolvimento urbano da cidade de Lusail.",
        arquitetura: "Seu desenho foi inspirado em elementos decorativos tradicionais da região e combina uma fachada marcante com soluções modernas de engenharia.",
        momentos: "Partidas da Copa do Mundo de 2022, incluindo a final entre Argentina e França.",
        curiosidade: "Foi o palco da final da Copa do Mundo de 2022.",
        fonte: "https://www.qatar2022.qa/"
    },
    {
        nome: "Japan National Stadium", regiao: "asia", cidade: "Tóquio, Japão",
        inauguracao: "21 de dezembro de 2019", clube: "Eventos esportivos",
        pesquisa: "Japan National Stadium Tokyo",
        historia: "Construído para os Jogos Olímpicos de Tóquio, tornou-se um dos principais espaços esportivos do Japão.",
        arquitetura: "Projeto moderno com elementos de madeira e integração visual com a paisagem urbana.",
        momentos: "Cerimônias dos Jogos Olímpicos e Paralímpicos de Tóquio 2020.",
        curiosidade: "Foi projetado pelo arquiteto Kengo Kuma.",
        fonte: "https://www.jpnsport.go.jp/"
    },
    {
        nome: "Saitama Stadium 2002", regiao: "asia", cidade: "Saitama, Japão",
        inauguracao: "26 de outubro de 2001", clube: "Urawa Red Diamonds e Seleção Japonesa",
        pesquisa: "Saitama Stadium 2002 Japan",
        historia: "Construído para a Copa do Mundo de 2002, tornou-se uma das principais arenas do futebol japonês.",
        arquitetura: "Estádio de grande porte, com arquibancadas próximas ao gramado e estrutura voltada ao futebol.",
        momentos: "Partidas da Copa do Mundo de 2002, incluindo jogos da seleção japonesa.",
        curiosidade: "É utilizado em partidas importantes da seleção do Japão.",
        fonte: "https://www.stadium2002.com/"
    },
    {
        nome: "Seoul World Cup Stadium", regiao: "asia", cidade: "Seul, Coreia do Sul",
        inauguracao: "10 de novembro de 2001", clube: "FC Seoul",
        pesquisa: "Seoul World Cup Stadium South Korea",
        historia: "Construído para a Copa do Mundo de 2002, tornou-se um dos principais estádios da Coreia do Sul.",
        arquitetura: "Sua cobertura foi inspirada no formato de uma pipa tradicional coreana.",
        momentos: "Partidas da Copa do Mundo de 2002, incluindo a semifinal entre Coreia do Sul e Alemanha.",
        curiosidade: "Também é conhecido como Sangam Stadium.",
        fonte: "https://www.sisul.or.kr/"
    },
    {
        nome: "Busan Asiad Main Stadium", regiao: "asia", cidade: "Busan, Coreia do Sul",
        inauguracao: "16 de setembro de 2001", clube: "Eventos esportivos",
        pesquisa: "Busan Asiad Main Stadium South Korea",
        historia: "Foi construído para os Jogos Asiáticos de 2002 e também recebeu partidas da Copa do Mundo de 2002.",
        arquitetura: "Complexo esportivo de grande capacidade, com cobertura e arquibancadas distribuídas ao redor do campo.",
        momentos: "Copa do Mundo de 2002 e Jogos Asiáticos de 2002.",
        curiosidade: "Seu projeto foi pensado para grandes eventos esportivos internacionais.",
        fonte: "https://www.busan.go.kr/"
    },
    {
        nome: "King Fahd International Stadium", regiao: "asia", cidade: "Riad, Arábia Saudita",
        inauguracao: "1987", clube: "Eventos e futebol saudita",
        pesquisa: "King Fahd International Stadium Riyadh",
        historia: "Foi durante décadas um dos estádios mais conhecidos da Arábia Saudita, recebendo partidas da seleção nacional e competições internacionais.",
        arquitetura: "Sua cobertura em formato de tenda é uma das características mais reconhecidas do estádio.",
        momentos: "Copa das Confederações de 1997 e Copa do Mundo Sub-20 de 1989.",
        curiosidade: "É conhecido popularmente como estádio da tenda.",
        fonte: "https://www.saff.com.sa/"
    },
    {
        nome: "King Abdullah Sports City", regiao: "asia", cidade: "Jeddah, Arábia Saudita",
        inauguracao: "1º de maio de 2014", clube: "Al-Ittihad e Al-Ahli",
        pesquisa: "King Abdullah Sports City Jeddah",
        historia: "É um grande complexo esportivo saudita utilizado em partidas de futebol e eventos internacionais.",
        arquitetura: "O estádio principal apresenta cobertura moderna e estrutura ampla, com arquibancadas ao redor do campo.",
        momentos: "Partidas de competições nacionais e internacionais, além de eventos esportivos.",
        curiosidade: "É conhecido como The Shining Jewel.",
        fonte: "https://www.spl.com.sa/"
    },
    {
        nome: "Khalifa International Stadium", regiao: "asia", cidade: "Doha, Catar",
        inauguracao: "1976", clube: "Eventos e seleção do Catar",
        pesquisa: "Khalifa International Stadium Doha Qatar",
        historia: "É um dos estádios mais tradicionais do Catar. Passou por reformas importantes para receber grandes competições internacionais.",
        arquitetura: "Possui arcos externos característicos e uma estrutura modernizada para grandes eventos.",
        momentos: "Copa do Mundo FIFA de 2022, incluindo a disputa pelo terceiro lugar.",
        curiosidade: "É um dos estádios mais antigos do Catar ainda utilizados em grandes competições.",
        fonte: "https://www.qfa.qa/"
    },
    {
        nome: "Beijing National Stadium", regiao: "asia", cidade: "Pequim, China",
        inauguracao: "28 de junho de 2008", clube: "Eventos esportivos",
        pesquisa: "Beijing National Stadium Bird Nest China",
        historia: "Construído para os Jogos Olímpicos de Pequim de 2008, tornou-se um dos edifícios esportivos mais conhecidos do mundo.",
        arquitetura: "Sua estrutura externa de aço lembra um ninho de pássaro, motivo pelo qual recebeu o apelido Bird's Nest.",
        momentos: "Cerimônias de abertura e encerramento dos Jogos Olímpicos de 2008 e eventos de 2022.",
        curiosidade: "Foi projetado com participação do escritório Herzog & de Meuron.",
        fonte: "https://www.n-s.cn/"
    },

    // ==================== ÁFRICA ====================
    {
        nome: "FNB Stadium", regiao: "africa", cidade: "Joanesburgo, África do Sul",
        inauguracao: "7 de outubro de 1989", clube: "Kaizer Chiefs e Seleção Sul-Africana",
        pesquisa: "FNB Stadium Soccer City Johannesburg",
        historia: "Um dos estádios mais emblemáticos da África. Passou por uma grande reconstrução antes da Copa do Mundo de 2010.",
        arquitetura: "Sua estrutura externa foi inspirada em uma cabaça africana, conhecida como Calabash.",
        momentos: "Abertura e final da Copa do Mundo de 2010.",
        curiosidade: "Também é conhecido como Soccer City.",
        fonte: "https://www.fnb.co.za/about-fnb/sponsorships/FNBStadium.html"
    },
    {
        nome: "Stade Mohammed V", regiao: "africa", cidade: "Casablanca, Marrocos",
        inauguracao: "6 de março de 1955", clube: "Wydad e Raja Casablanca",
        pesquisa: "Stade Mohammed V Casablanca Morocco",
        historia: "É um dos estádios históricos do futebol africano. Recebeu grandes partidas do futebol marroquino e competições continentais.",
        arquitetura: "Estádio tradicional, com arquibancadas distribuídas ao redor do campo e modernizações ao longo de sua história.",
        momentos: "Partidas importantes do futebol marroquino e competições africanas.",
        curiosidade: "Já foi conhecido como Stade Marcel-Cerdan e Stade d'Honneur.",
        fonte: "https://www.cafonline.com/"
    },
    {
        nome: "Cairo International Stadium", regiao: "africa", cidade: "Cairo, Egito",
        inauguracao: "23 de julho de 1960", clube: "Seleção Egípcia e clubes locais",
        pesquisa: "Cairo International Stadium Egypt",
        historia: "É um dos principais complexos esportivos do Egito e recebe partidas importantes da seleção nacional e dos clubes do país.",
        arquitetura: "Projetado pelo arquiteto Werner March, possui uma grande estrutura esportiva e arquibancadas amplas.",
        momentos: "Copas Africanas de Nações de 2006 e 2019.",
        curiosidade: "Seu complexo inclui instalações para diversas modalidades esportivas.",
        fonte: "https://www.cairo.gov.eg/"
    },
    {
        nome: "Stade Olympique Hammadi Agrebi", regiao: "africa", cidade: "Radès, Tunísia",
        inauguracao: "6 de julho de 2001", clube: "Seleção Tunisiana",
        pesquisa: "Stade Olympique Hammadi Agrebi Rades Tunisia",
        historia: "Construído para os Jogos Mediterrâneos de 2001, tornou-se um dos principais estádios da Tunísia.",
        arquitetura: "Estádio de grande porte, com arquibancadas ao redor do gramado e cobertura em setores da arena.",
        momentos: "Partidas da seleção tunisiana e finais do futebol africano.",
        curiosidade: "Também é conhecido como Estádio Olímpico de Radès.",
        fonte: "https://www.stadiumguide.com/stade-de-rades/"
    },

    // ==================== OCEANIA ====================
    {
        nome: "Accor Stadium", regiao: "oceania", cidade: "Sydney, Austrália",
        inauguracao: "1999", clube: "Eventos esportivos",
        pesquisa: "Accor Stadium Sydney Australia",
        historia: "Construído para os Jogos Olímpicos de Sydney de 2000, tornou-se um dos principais espaços esportivos e de entretenimento da Austrália.",
        arquitetura: "Estádio moderno, originalmente projetado para receber mais de 110 mil espectadores, com estrutura adaptada posteriormente.",
        momentos: "Jogos Olímpicos de 2000 e final da Copa do Mundo de Rugby de 2003.",
        curiosidade: "Também foi conhecido como Stadium Australia.",
        fonte: "https://www.venuesnsw.com/our-venues/accor_stadium"
    },
    {
        nome: "Melbourne Cricket Ground", regiao: "oceania", cidade: "Melbourne, Austrália",
        inauguracao: "1853", clube: "Eventos esportivos",
        pesquisa: "Melbourne Cricket Ground MCG Australia",
        historia: "Um dos estádios históricos mais importantes do mundo. Recebe partidas de críquete, futebol australiano e outros eventos esportivos.",
        arquitetura: "Grande arena oval com arquibancadas em diferentes níveis e estrutura modernizada ao longo dos anos.",
        momentos: "Jogos Olímpicos de 1956 e competições internacionais de críquete.",
        curiosidade: "É conhecido pela abreviação MCG e tem capacidade superior a 100 mil pessoas em determinadas configurações.",
        fonte: "https://www.mcg.org.au/about/history"
    },
    {
        nome: "Eden Park", regiao: "oceania", cidade: "Auckland, Nova Zelândia",
        inauguracao: "1900", clube: "Eventos esportivos",
        pesquisa: "Eden Park Auckland New Zealand",
        historia: "É um dos principais espaços esportivos da Nova Zelândia, tradicionalmente ligado ao rúgbi e ao críquete.",
        arquitetura: "Estádio multiuso que passou por diversas ampliações e modernizações.",
        momentos: "Final da Copa do Mundo de Rugby de 2011 e partidas da Copa do Mundo Feminina de 2023.",
        curiosidade: "É considerado um dos locais esportivos mais tradicionais do país.",
        fonte: "https://edenpark.co.nz/about/our-past-and-present/"
    },
    {
        nome: "Sky Stadium", regiao: "oceania", cidade: "Wellington, Nova Zelândia",
        inauguracao: "3 de janeiro de 2000", clube: "Wellington Phoenix e eventos",
        pesquisa: "Sky Stadium Wellington New Zealand",
        historia: "É uma arena multiuso que recebe partidas de futebol, rúgbi e críquete, além de grandes eventos.",
        arquitetura: "Possui formato oval e estrutura moderna, sendo conhecido popularmente como The Cake Tin.",
        momentos: "Copa do Mundo de Rugby de 2011 e Copa do Mundo Feminina de 2023.",
        curiosidade: "Seu nome anterior era Westpac Stadium.",
        fonte: "https://www.skystadium.co.nz/"
    }
];


// ==================== ELEMENTOS DA PÁGINA ====================

const listaEstadios = document.querySelector("#lista-estadios");
const indicadoresEstadios = document.querySelector("#indicadores-estadios");
const botaoAnterior = document.querySelector("#estadio-anterior");
const botaoProximo = document.querySelector("#estadio-proximo");
const progressoEstadios = document.querySelector("#progresso-estadios");
const modalEstadio = document.querySelector("#modal-estadio");
const fecharModalEstadio = document.querySelector("#fechar-modal-estadio");
const detalhesEstadio = document.querySelector("#detalhes-estadio");


function atualizarSetasCarrossel() {
    if (!listaEstadios || !botaoAnterior || !botaoProximo) return;

    const inicio = listaEstadios.scrollLeft <= 5;

    const final =
        listaEstadios.scrollLeft + listaEstadios.clientWidth >=
        listaEstadios.scrollWidth - 5;

    botaoAnterior.style.opacity = inicio ? "0.3" : "1";
    botaoAnterior.style.pointerEvents = inicio ? "none" : "auto";

    botaoProximo.style.opacity = final ? "0.3" : "1";
    botaoProximo.style.pointerEvents = final ? "none" : "auto";

    if (progressoEstadios) {
        const distanciaTotal =
            listaEstadios.scrollWidth - listaEstadios.clientWidth;

        const porcentagem = distanciaTotal > 0
            ? (listaEstadios.scrollLeft / distanciaTotal) * 100
            : 100;

        progressoEstadios.style.width = `${porcentagem}%`;
    }
}

listaEstadios.addEventListener("scroll", atualizarSetasCarrossel);

window.addEventListener("resize", atualizarSetasCarrossel);


let estadiosFiltrados = [...estadios];
let imagensEstadioAtual = [];
let observadorEstadios = null;
let identificadorModal = 0;

const cacheImagens = new Map();

// ==================== FUNÇÕES AUXILIARES ====================

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

function nomeRegiao(regiao) {
    const nomes = {
        brasil: "Brasil",
        europa: "Europa",
        "america-sul": "América do Sul",
        "america-norte": "América do Norte",
        asia: "Ásia",
        africa: "África",
        oceania: "Oceania"
    };

    return nomes[regiao] || regiao;
}

function limparTextoHTML(texto) {
    const elemento = document.createElement("div");
    elemento.innerHTML = texto || "";
    return elemento.textContent || elemento.innerText || "";
}

// ==================== BUSCA DE IMAGENS ====================


async function buscarImagensEstadio(estadio, limite = 8) {
    const consultas = [
        estadio.pesquisa || estadio.nome,
        `${estadio.nome} ${estadio.cidade}`,
        `${estadio.nome} stadium`,
        `${estadio.cidade} football stadium`
    ].filter(Boolean);

    const imagensEncontradas = [];
    const urlsUsadas = new Set();

    for (const consulta of consultas) {
        if (imagensEncontradas.length >= limite) break;

        try {
            const parametros = new URLSearchParams({
                action: "query",
                generator: "search",
                gsrsearch: consulta,
                gsrnamespace: "6",
                gsrlimit: "30",
                prop: "imageinfo",
                iiprop: "url|extmetadata",
                iiurlwidth: "1200",
                format: "json",
                origin: "*"
            });

            const resposta = await fetch(
                `https://commons.wikimedia.org/w/api.php?${parametros}`
            );

            if (!resposta.ok) continue;

            const dados = await resposta.json();
            const paginas = Object.values(dados.query?.pages || {});

            for (const pagina of paginas) {
                const informacao = pagina.imageinfo?.[0];

                if (!informacao) continue;

                const url = informacao.thumburl || informacao.url;

                if (!url || urlsUsadas.has(url)) continue;

                const metadados = informacao.extmetadata || {};

                const descricao = (
                    metadados.ImageDescription?.value || ""
                ).replace(/<[^>]*>/g, "").trim();

                imagensEncontradas.push({
                    url,
                    titulo: pagina.title || "Imagem do estádio",
                    credito: (
                        metadados.Artist?.value || "Autor não informado"
                    ).replace(/<[^>]*>/g, "").trim(),
                    licenca: (
                        metadados.LicenseShortName?.value || "Licença não informada"
                    ).replace(/<[^>]*>/g, "").trim(),
                    descricao,
                    categoria: consulta
                });

                urlsUsadas.add(url);

                if (imagensEncontradas.length >= limite) break;
            }
        } catch (erro) {
            console.warn(
                `Erro ao buscar imagens de ${estadio.nome}:`,
                erro
            );
        }
    }

    return imagensEncontradas;
}


// ==================== CARREGAR IMAGEM DO CARD ====================

async function carregarImagemDoCard(card, estadio) {

    const areaImagem = card.querySelector(".imagem-card-estadio");

    if (!areaImagem) return;

    try {
        const imagens = await buscarImagensEstadio(estadio, 1);

        if (!card.isConnected) return;

        if (!imagens.length) {
            areaImagem.innerHTML =
                "<div class='imagem-indisponivel'>Imagem não encontrada</div>";
            return;
        }

        areaImagem.innerHTML = `
            <img
                src="${escaparHTML(imagens[0].url)}"
                alt="${escaparHTML(estadio.nome)}"
                loading="lazy"
            >
        `;

        const imagem = areaImagem.querySelector("img");

        imagem.onerror = () => {
            areaImagem.innerHTML =
                "<div class='imagem-indisponivel'>Imagem indisponível</div>";
        };

    } catch (erro) {
        console.error("Erro no card:", estadio.nome, erro);

        areaImagem.innerHTML =
            "<div class='imagem-indisponivel'>Erro ao carregar imagem</div>";
    }
}

// ==================== INDICADORES ====================

function renderizarIndicadores() {

    if (!indicadoresEstadios) return;

    indicadoresEstadios.innerHTML = `
        <span>${estadiosFiltrados.length} estádios encontrados</span>
    `;
}

// ==================== EXIBIR ESTÁDIOS ====================

function renderizarEstadios() {

    if (!listaEstadios) return;

    if (observadorEstadios) {
        observadorEstadios.disconnect();
    }

    listaEstadios.innerHTML = "";

    if (!estadiosFiltrados.length) {

        listaEstadios.innerHTML = `
            <p class="mensagem-vazia">
                Nenhum estádio encontrado nesta região.
            </p>
        `;

        renderizarIndicadores();
        return;
    }

    observadorEstadios = "IntersectionObserver" in window
        ? new IntersectionObserver((entradas, observador) => {

            entradas.forEach(entrada => {

                if (!entrada.isIntersecting) return;

                const card = entrada.target;

                observador.unobserve(card);

                const estadio = estadiosFiltrados.find(
                    item => item.nome === card.dataset.estadio
                );

                if (estadio) {
                    carregarImagemDoCard(card, estadio);
                }
            });

        }, {
            root: null,
            rootMargin: "300px",
            threshold: 0.01
        })
        : null;

    estadiosFiltrados.forEach(estadio => {

        const card = document.createElement("article");

        card.className = "card-estadio";
        card.dataset.estadio = estadio.nome;

        card.innerHTML = `
            <div class="imagem-card-estadio">
                <div class="imagem-carregando">
                    Carregando imagem...
                </div>
            </div>

            <div class="conteudo-card-estadio">

                <span class="regiao-estadio">
                    ${escaparHTML(nomeRegiao(estadio.regiao))}
                </span>

                <h3>${escaparHTML(estadio.nome)}</h3>

                <p class="cidade-estadio">
                    ${escaparHTML(estadio.cidade)}
                </p>

                <p class="ano-estadio">
                    Inauguração: ${escaparHTML(estadio.inauguracao)}
                </p>

                <button class="botao-detalhes-estadio" type="button">
                    Ver detalhes
                </button>

            </div>
        `;

        card.addEventListener("click", () => {
            abrirDetalhesEstadio(estadio);
        });

        listaEstadios.appendChild(card);

        if (observadorEstadios) {
            observadorEstadios.observe(card);
        } else {
            carregarImagemDoCard(card, estadio);
        }
    });

    renderizarIndicadores();
    atualizarSetasCarrossel();
}

// ==================== FILTROS ====================

function filtrarEstadios(regiao) {

    if (regiao === "todos") {
        estadiosFiltrados = [...estadios];
    } else {
        estadiosFiltrados = estadios.filter(
            estadio => estadio.regiao === regiao
        );
    }

    renderizarEstadios();
}

document.querySelectorAll("[data-regiao]").forEach(botao => {

    botao.addEventListener("click", () => {

        const regiao = botao.dataset.regiao;

        document.querySelectorAll("[data-regiao]").forEach(item => {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        filtrarEstadios(regiao);
    });
});

// ==================== BOTÕES DE NAVEGAÇÃO ====================

if (botaoAnterior) {


    botaoAnterior.addEventListener("click", () => {
        if (!listaEstadios) return;

        const card = listaEstadios.querySelector(".card-estadio");
        if (!card) return;

        const espacamento = 22;
        const larguraCard = card.getBoundingClientRect().width;

        listaEstadios.scrollBy({
            left: -(larguraCard + espacamento),
            behavior: "smooth"
        });
    });

    botaoProximo.addEventListener("click", () => {
        if (!listaEstadios) return;

        const card = listaEstadios.querySelector(".card-estadio");
        if (!card) return;

        const espacamento = 22;
        const larguraCard = card.getBoundingClientRect().width;

        listaEstadios.scrollBy({
            left: larguraCard + espacamento,
            behavior: "smooth"
        });
    });

}

if (botaoProximo) {

    botaoProximo.addEventListener("click", () => {

        if (!listaEstadios) return;

        listaEstadios.scrollBy({
            left: listaEstadios.clientWidth * 0.8,
            behavior: "smooth"
        });
    });
}

// ==================== MODAL DE DETALHES ====================


async function abrirDetalhesEstadio(estadio) {

    if (!modalEstadio || !detalhesEstadio) return;

    const identificadorAtual = ++identificadorModal;

    modalEstadio.classList.add("ativo");
    modalEstadio.setAttribute("aria-hidden", "false");

    detalhesEstadio.innerHTML = `
        <div class="carregando-detalhes">
            <p>Carregando informações e imagens...</p>
        </div>
    `;

    const imagens = await buscarImagensEstadio(estadio, 8);

    if (identificadorAtual !== identificadorModal) return;

    imagensEstadioAtual = imagens;

    const informar = valor =>
        escaparHTML(valor || "Não informado");

    const imagemPrincipal = imagens.length
        ? escaparHTML(imagens[0].url)
        : "";

    const galeria = imagens.length
        ? imagens.map(imagem => `
            <figure class="imagem-galeria-estadio">
                <img
                    src="${escaparHTML(imagem.url)}"
                    alt="${escaparHTML(estadio.nome)}"
                    loading="lazy"
                >

                <figcaption>
                    <strong>${escaparHTML(imagem.categoria)}</strong>
                    <span>${escaparHTML(imagem.titulo)}</span>
                    <small>Crédito: ${escaparHTML(imagem.credito)}</small>
                    <small>Licença: ${escaparHTML(imagem.licenca)}</small>
                </figcaption>
            </figure>
        `).join("")
        : "<p>Não foi possível encontrar imagens para este estádio.</p>";

    const fichaTecnica = [
        ["Inauguração", estadio.inauguracao],
        ["Capacidade", estadio.capacidade],
        ["Cidade", estadio.cidade],
        ["País", estadio.pais],
        ["Principal clube ou uso", estadio.clube],
        ["Localização", estadio.localizacao],
        ["Dimensões", estadio.dimensoes],
        ["Recorde de público", estadio.recordePublico]
    ].filter(item => item[1]);

    const informacoesExtras = fichaTecnica.map(item => `
        <div class="item-ficha-estadio">
            <span>${escaparHTML(item[0])}</span>
            <strong>${informar(item[1])}</strong>
        </div>
    `).join("");

    detalhesEstadio.innerHTML = `

        <div class="hero-detalhes-estadio"
            style="${imagemPrincipal
                ? `background-image: linear-gradient(to top, rgba(5,10,20,.98), rgba(5,10,20,.15)), url('${imagemPrincipal}')`
                : ""}">

            <div class="hero-conteudo-estadio">

                <span class="regiao-estadio">
                    ${informar(nomeRegiao(estadio.regiao))}
                </span>

                <h2>${informar(estadio.nome)}</h2>

                <p>${informar(estadio.cidade)}${estadio.pais ? ` — ${informar(estadio.pais)}` : ""}</p>

                <span class="hero-inauguracao-estadio">
                    Inaugurado em ${informar(estadio.inauguracao)}
                </span>

            </div>

        </div>

        <section class="ficha-tecnica-estadio">

            <div class="titulo-secao-estadio">
                <span>INFORMAÇÕES</span>
                <h3>Ficha técnica</h3>
            </div>

            <div class="grade-ficha-estadio">
                ${informacoesExtras || "<p>Informações técnicas ainda não cadastradas.</p>"}
            </div>

        </section>

        <section class="texto-detalhes-estadio">
            <h3>História do estádio</h3>
            <p>${informar(estadio.historia)}</p>
        </section>

        <section class="texto-detalhes-estadio">
            <h3>Arquitetura e estrutura</h3>
            <p>${informar(estadio.arquitetura)}</p>
        </section>

        <section class="texto-detalhes-estadio">
            <h3>Momentos históricos</h3>
            <p>${informar(estadio.momentos)}</p>
        </section>

        <section class="texto-detalhes-estadio">
            <h3>Curiosidades</h3>
            <p>${informar(estadio.curiosidade)}</p>
        </section>

        <section class="galeria-estadio">

            <div class="titulo-secao-estadio">
                <span>IMAGENS</span>
                <h3>Galeria do estádio</h3>
                <p>Registros visuais e fotografias disponíveis.</p>
            </div>

            <div class="grade-imagens-estadio">
                ${galeria}
            </div>

        </section>

        <div class="fonte-estadio">

            <strong>Fontes e créditos</strong>

            <a
                href="${escaparHTML(estadio.fonte)}"
                target="_blank"
                rel="noopener noreferrer"
            >
                Consultar informações do estádio
            </a>

            <p class="credito-wikimedia">
                As imagens são consultadas no Wikimedia Commons.
                Os créditos e as licenças são exibidos junto às imagens quando disponíveis.
            </p>

            <a
                href="https://commons.wikimedia.org/"
                target="_blank"
                rel="noopener noreferrer"
            >
                Consultar Wikimedia Commons
            </a>

        </div>
    `;
}


// ==================== FECHAR MODAL ====================

function fecharDetalhesEstadio() {

    if (!modalEstadio) return;

    identificadorModal++;

    modalEstadio.classList.remove("ativo");
    modalEstadio.setAttribute("aria-hidden", "true");
}

if (fecharModalEstadio) {

    fecharModalEstadio.addEventListener(
        "click",
        fecharDetalhesEstadio
    );
}

if (modalEstadio) {

    modalEstadio.addEventListener("click", evento => {

        if (evento.target === modalEstadio) {
            fecharDetalhesEstadio();
        }
    });
}

document.addEventListener("keydown", evento => {

    if (evento.key === "Escape") {
        fecharDetalhesEstadio();
    }
});

// ==================== INICIALIZAÇÃO ====================

renderizarEstadios();

console.log(
    `Sistema de estádios carregado: ${estadios.length} estádios.`
);

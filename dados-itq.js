// Dados da obra de Itaquitinga (PRSLOT3): plantas limpas geradas das camadas dos PDFs do kit licitante, frentes de serviço (áreas, redes em linha e muralhas) e checklists de infraestrutura.
// Nunca altere o "id" de setor, serviço ou item já usado: as liberações gravadas no banco apontam para eles.
window.OBRA={
"id": "itq",
"titulo": "Obras de infraestrutura, saneamento e contenção — Complexo Prisional de Itaquitinga",
"tituloCurto": "Itaquitinga (PRSLOT3)",
"etiquetas": [
"Infraestrutura e saneamento",
"Contenção da voçoroca",
"ETE · Água · Esgoto",
"SEPE · SEAP"
],
"subtitulo": "Mapa de liberação dos serviços — kit licitante PRSLOT3 (ITQ)",
"coords": [
-7.665,
-35.1
],
"empreiteira": "",
"rotulos": true,
"plantas": [
{
"id": "itq-norte",
"n": "Implantação norte — PIT-03, PIT-04, PIT-05 e ETE",
"b": [
0,
0,
1860,
860
],
"img": "itq-norte.webp",
"links": [
{
"n": "Área da ETE",
"to": "itq-ete",
"p": "120,125 225,125 225,395 120,395",
"c": [
172,
78
]
}
]
},
{
"id": "itq-sul",
"n": "Implantação sul — PIT-01, PIT-02, ADM geral e casa de bombas",
"b": [
0,
0,
1200,
965
],
"img": "itq-sul.webp"
},
{
"id": "itq-voc",
"n": "Contenção da voçoroca",
"b": [
0,
0,
1060,
895
],
"img": "itq-voc.webp"
},
{
"id": "itq-dren",
"n": "Drenagem — destino final",
"b": [
0,
0,
1060,
900
],
"img": "itq-dren.webp"
},
{
"id": "itq-ete",
"n": "Área da ETE",
"b": [
0,
0,
660,
1120
],
"img": "itq-ete.webp",
"links": [
{
"n": "Bloco ADM",
"to": "itq-adm",
"p": "368,890 422,890 422,940 368,940",
"c": [
395.0,
885.0
]
}
]
},
{
"id": "itq-adm",
"n": "Bloco ADM da ETE",
"b": [
0,
0,
415,
345
],
"img": "itq-adm.webp"
}
],
"areasMolhadas": "WC|BWC",
"servicos": [
{
"id": "i_terra",
"n": "Terraplenagem, escavação e bota-fora",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Locação e cotas de projeto",
"c": "Off-sets, cristas e pés de talude locados pela topografia; desvio ≤ 10 cm em planta e ≤ 5 cm em cota.",
"m": "Conferir notas de serviço da topografia e piquetes no campo."
},
{
"id": "p2",
"et": "Pré-requisito",
"n": "Limpeza e remoção de entulho",
"c": "Área sem vegetação, raízes, construções antigas e lixo antes de escavar ou aterrar.",
"m": "Inspeção visual e fotos do antes."
},
{
"id": "e1",
"et": "Execução",
"n": "Escavação e retaludamento",
"c": "Inclinações e bermas conforme o quadro de soluções (ex.: 1:1,5 com bermas de 2,00 m); superfície regular, sem sulcos.",
"m": "Gabarito/clinômetro e trena; seção conferida a cada estaca."
},
{
"id": "e2",
"et": "Execução",
"n": "Aterro compactado em camadas",
"c": "Camadas ≤ 20 cm; umidade ótima ±2%; grau de compactação ≥ 100% do Proctor Normal na camada final.",
"m": "Ensaios de controle (frasco de areia/densímetro) com laudo; 1 ensaio por camada e por trecho."
},
{
"id": "e3",
"et": "Execução",
"n": "Carga, transporte e destinação do material",
"c": "Volume e peso transportados comprovados; destino licenciado (tratamento de material/bota-fora autorizado).",
"m": "Tickets de pesagem, MTR e comprovante do local de destino, conferidos com a medição (t e t×km)."
},
{
"id": "n1",
"et": "Entrega",
"n": "Geometria final",
"c": "Cotas e inclinações finais conforme projeto; plataformas com caimento para a drenagem, sem poças.",
"m": "Levantamento topográfico final (as built) comparado ao projeto."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Volumes de escavação, aterro e transporte iguais aos medidos pela topografia e pelos tickets; nada medido sem comprovante.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Sem material solto, entulho ou erosões; bermas e cristas regulares.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_estr",
"n": "Estruturas de concreto (fundações, bases, muros e castelos)",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Locação dos eixos e fundações",
"c": "Eixos e cotas conferidos pela topografia antes da escavação; estacas/radier no local e na cota de projeto.",
"m": "Gabarito, trena e nível; conferir com a planta de locação."
},
{
"id": "p2",
"et": "Pré-requisito",
"n": "Lastro e fôrmas",
"c": "Lastro de concreto magro executado; fôrmas no prumo e esquadro, travadas, estanques e limpas.",
"m": "Prumo, esquadro, trena; desvio ≤ 5 mm."
},
{
"id": "e1",
"et": "Execução",
"n": "Armaduras",
"c": "Bitolas, quantidades, espaçamentos, ancoragens e emendas conforme projeto; cobrimento garantido com espaçadores (NBR 6118).",
"m": "Conferência barra a barra antes de concretar, com liberação por escrito."
},
{
"id": "e2",
"et": "Execução",
"n": "Concretagem",
"c": "Concreto com nota fiscal e fck do projeto; abatimento (slump) dentro do especificado; lançamento sem segregação e adensamento com vibrador.",
"m": "Slump por caminhão (NBR 16889) e moldagem de corpos de prova (NBR 5738)."
},
{
"id": "e3",
"et": "Execução",
"n": "Cura",
"c": "Cura úmida por no mínimo 7 dias.",
"m": "Inspeção diária e registro no RDO."
},
{
"id": "n1",
"et": "Entrega",
"n": "Resistência do concreto",
"c": "fck dos corpos de prova ≥ fck do projeto aos 28 dias.",
"m": "Laudo de rompimento (NBR 5739) por lote."
},
{
"id": "n2",
"et": "Entrega",
"n": "Dimensões e acabamento das peças",
"c": "Dimensões ±1 cm; sem ninhos, bicheiras, trincas ou armadura aparente.",
"m": "Trena e inspeção visual após a desforma; reparos aprovados pelo fiscal."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Volume de concreto, peso de aço e área de fôrma conforme projeto e notas fiscais.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Pontas de arame e pregos retirados; sem restos de fôrma ou concreto em volta.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_grampo",
"n": "Solo grampeado (contenção)",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Talude retaludado na geometria do projeto",
"c": "Inclinação 1:3,27 com bermas de 0,80 m no trecho grampeado; face regular.",
"m": "Topografia e gabarito."
},
{
"id": "e1",
"et": "Execução",
"n": "Perfuração dos grampos",
"c": "Comprimento L = 12 m, diâmetro de 100 mm, espaçamento 1,5 × 1,5 m e inclinação de projeto; furos limpos.",
"m": "Conferir comprimento da haste e malha com trena em cada grampo; planilha de controle."
},
{
"id": "e2",
"et": "Execução",
"n": "Barra, centralizadores e proteção",
"c": "Barra de aço com centralizadores e proteção anticorrosiva; tubo de injeção posicionado.",
"m": "Inspeção antes da inserção de cada barra."
},
{
"id": "e3",
"et": "Execução",
"n": "Injeção de calda de cimento",
"c": "Bainha e reinjeções conforme projeto; volume de calda registrado por grampo.",
"m": "Planilha de injeção (volume e pressão) e moldagem de corpos de prova da calda."
},
{
"id": "n1",
"et": "Entrega",
"n": "Ensaios de arrancamento",
"c": "Ensaios na quantidade e na carga definidas no projeto (NBR 16920-2), todos aprovados.",
"m": "Relatório dos ensaios com ART."
},
{
"id": "n2",
"et": "Entrega",
"n": "Cabeça dos grampos",
"c": "Placa/ancoragem e porca instaladas e apertadas em todos os grampos; chapa com proteção (jateamento e fundo).",
"m": "Contagem e inspeção visual."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Metros de grampo executados iguais aos do projeto (4.000 m no orçamento), conferidos na planilha de perfuração.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Face do talude limpa, sem calda escorrida nem barras soltas.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_dreno",
"n": "Drenos profundos",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Locação e cota de fundo",
"c": "Traçado e cota de fundo conforme projeto; declividade mínima de 1% em direção à saída.",
"m": "Topografia/nível a cada 20 m."
},
{
"id": "e1",
"et": "Execução",
"n": "Escavação da vala",
"c": "Seção 0,50 × 1,50 m (ou a do projeto), paredes estáveis e fundo regularizado.",
"m": "Trena e gabarito por trecho."
},
{
"id": "e2",
"et": "Execução",
"n": "Manta geotêxtil, tubo e material drenante",
"c": "Geotêxtil envolvendo todo o dreno com transpasse ≥ 30 cm; tubo PVC perfurado no fundo; brita limpa, sem finos.",
"m": "Inspeção antes do fechamento, com fotos por trecho."
},
{
"id": "e3",
"et": "Execução",
"n": "Fechamento e reaterro",
"c": "Manta fechada por cima; reaterro compactado sem danificar o dreno.",
"m": "Inspeção visual."
},
{
"id": "n1",
"et": "Entrega",
"n": "Funcionamento",
"c": "Saída livre, com dissipador; água escoa no teste.",
"m": "Teste com água/observação após chuva, registrado no RDO."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Metros de dreno executados iguais aos do projeto (13.650 m no orçamento), conferidos por trecho.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Sem material espalhado; saídas desobstruídas.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_prot",
"n": "Proteção superficial dos taludes (geomanta e revegetação)",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Superfície preparada",
"c": "Talude regularizado, sem sulcos nem material solto; drenagem superficial pronta.",
"m": "Inspeção visual."
},
{
"id": "e1",
"et": "Execução",
"n": "Geomanta / biomanta",
"c": "Rolos no sentido do talude; transpasse ≥ 10 cm (ou o do fabricante); ancoragem em vala na crista.",
"m": "Trena e inspeção visual."
},
{
"id": "e2",
"et": "Execução",
"n": "Grampos de fixação e cabos de aço",
"c": "Grampos metálicos no espaçamento do projeto; cabos de aço tensionados e fixados.",
"m": "Contagem por m² e teste manual."
},
{
"id": "e3",
"et": "Execução",
"n": "Revegetação",
"c": "Semeadura/hidrossemeadura ou grama conforme projeto, com irrigação inicial.",
"m": "Inspeção visual e registro no RDO."
},
{
"id": "n1",
"et": "Entrega",
"n": "Pegamento da vegetação e ausência de erosão",
"c": "Cobertura vegetal ≥ 90% e nenhum sulco de erosão após chuvas.",
"m": "Vistoria após o período de pegamento."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Área de geomanta igual à do projeto (10.630 m² no orçamento).",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Sem sobras de manta, grampos ou embalagens no talude.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_canal",
"n": "Canaletas e descidas d’água",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Base e locação",
"c": "Base compactada e regularizada; traçado e cotas conforme projeto.",
"m": "Topografia e régua."
},
{
"id": "e1",
"et": "Execução",
"n": "Canaletas pré-moldadas",
"c": "Peças sem trincas, alinhadas, com declividade contínua e juntas argamassadas.",
"m": "Linha, nível e inspeção visual."
},
{
"id": "e2",
"et": "Execução",
"n": "Escada hidráulica (descida em degraus)",
"c": "Fôrma, armação e concreto fck 20 MPa conforme projeto; degraus nas dimensões do detalhe.",
"m": "Conferência antes de concretar e trena após desforma."
},
{
"id": "e3",
"et": "Execução",
"n": "Tubos e caixas de passagem",
"c": "Tubo PEAD assentado no berço e na declividade; caixas com tampa.",
"m": "Nível e inspeção visual."
},
{
"id": "n1",
"et": "Entrega",
"n": "Escoamento e dissipação",
"c": "Água escoa sem transbordar nem empoçar; saída com dissipador de energia.",
"m": "Teste com água ou observação após chuva."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidades de canaletas (un), concreto da escada (m³) e tubos (m) conforme projeto.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Canaletas desobstruídas, sem terra nem entulho.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_dren",
"n": "Drenagem pluvial",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Vala e berço",
"c": "Vala na largura e profundidade de projeto; fundo regularizado com berço de areia.",
"m": "Trena e nível."
},
{
"id": "e1",
"et": "Execução",
"n": "Assentamento dos tubos",
"c": "Tubos PEAD alinhados, na declividade de projeto, juntas encaixadas e vedadas.",
"m": "Nível a cada trecho entre caixas/PVs."
},
{
"id": "e2",
"et": "Execução",
"n": "Poços de visita, caixas e bocas de lobo",
"c": "Dimensões, tampas/grelhas e cotas conforme projeto; tampas niveladas com o piso.",
"m": "Trena e inspeção visual."
},
{
"id": "e3",
"et": "Execução",
"n": "Valetas de concreto",
"c": "Espessura 0,10 m, geometria do detalhe, juntas de dilatação seladas.",
"m": "Trena e inspeção visual."
},
{
"id": "e4",
"et": "Execução",
"n": "Reaterro compactado",
"c": "Camadas compactadas sem deslocar os tubos.",
"m": "Inspeção e ensaio se exigido."
},
{
"id": "n1",
"et": "Entrega",
"n": "Escoamento",
"c": "Água escoa até o lançamento sem pontos de acúmulo.",
"m": "Teste com água ou observação após chuva."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Metros de tubo, valeta e quantidade de PVs/caixas conforme projeto.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Tubos e caixas limpos, sem terra ou entulho dentro.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_agua",
"n": "Rede de água e castelos d’água",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Vala, recobrimento e berço",
"c": "Profundidade que garanta recobrimento mínimo do projeto (≥ 0,60 m; ≥ 0,80 m sob tráfego); berço de areia.",
"m": "Trena por trecho."
},
{
"id": "e1",
"et": "Execução",
"n": "Tubos PEAD e soldas",
"c": "PEAD PE100 PN16 no diâmetro de projeto; solda de topo/eletrofusão por soldador qualificado, com registro.",
"m": "Conferir certificado do tubo e planilha de soldas."
},
{
"id": "e2",
"et": "Execução",
"n": "Registros, ventosas e caixas",
"c": "Registros de manobra nas caixas do projeto, abrindo e fechando por completo; caixas com tampa.",
"m": "Teste de manobra em todos os registros."
},
{
"id": "e3",
"et": "Execução",
"n": "Fita de sinalização e reaterro",
"c": "Fita de aviso acima da tubulação; reaterro compactado.",
"m": "Inspeção antes do fechamento."
},
{
"id": "n1",
"et": "Entrega",
"n": "Teste de estanqueidade (pressão hidrostática)",
"c": "Pressão de ensaio do projeto (no mínimo 1,5 × a pressão de serviço) mantida pelo tempo especificado, sem queda nem vazamento.",
"m": "Teste por trecho com manômetro calibrado e relatório assinado."
},
{
"id": "n2",
"et": "Entrega",
"n": "Desinfecção e funcionamento",
"c": "Rede desinfetada (NBR 10156); castelos e reservatório enchem, bombas recalcam e boias/automação funcionam.",
"m": "Teste de funcionamento acompanhado pelo fiscal."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Metros de tubo por diâmetro, conexões e registros conforme projeto.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Caixas limpas, tampas no lugar e sem vazamentos aparentes.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_esg",
"n": "Rede coletora e emissário de esgoto",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Cotas de fundo dos PVs",
"c": "Cotas de fundo e tampa conforme tabela do projeto (±2 cm); declividades garantidas entre PVs.",
"m": "Nivelamento topográfico de cada PV."
},
{
"id": "e1",
"et": "Execução",
"n": "Assentamento dos tubos",
"c": "Tubos alinhados entre PVs, juntas elásticas montadas, berço e envoltória conforme projeto.",
"m": "Nível e inspeção por trecho."
},
{
"id": "e2",
"et": "Execução",
"n": "Poços de visita",
"c": "Diâmetro, canaletas (calha) no fundo, degraus e tampão conforme projeto; PVs novos onde indicado (\"executar PV\").",
"m": "Inspeção visual e trena."
},
{
"id": "e3",
"et": "Execução",
"n": "Ligações aos PITs e às redes existentes",
"c": "Interligações nas cotas do projeto, sem degrau contra o fluxo.",
"m": "Inspeção antes do reaterro."
},
{
"id": "n1",
"et": "Entrega",
"n": "Estanqueidade e alinhamento",
"c": "Trechos sem vazamento e sem contrapendência.",
"m": "Teste de estanqueidade (água ou ar) e inspeção com espelho/lanterna entre PVs."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Metros de rede e quantidade de PVs conforme projeto.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "PVs limpos, sem entulho; tampões nivelados.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_ete",
"n": "ETE e estação elevatória",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Bases e elevatória prontas",
"c": "Bases niveladas (±3 mm) e chumbadores na posição do fabricante; poço da elevatória estanque.",
"m": "Nível, trena e teste de estanqueidade do poço."
},
{
"id": "e1",
"et": "Execução",
"n": "Montagem dos módulos da ETE",
"c": "Equipamentos montados conforme fabricante; tubulações, válvulas e conexões completas.",
"m": "Checklist de montagem do fabricante."
},
{
"id": "e2",
"et": "Execução",
"n": "Bombas e quadro de comando",
"c": "Bombas com rotação correta, corrente dentro da placa, boias/sensores de nível atuando e alarmes funcionando.",
"m": "Teste de partida com alicate amperímetro."
},
{
"id": "e3",
"et": "Execução",
"n": "Soprador e aeração",
"c": "Soprador instalado no abrigo, com difusores distribuindo o ar uniformemente.",
"m": "Teste de funcionamento."
},
{
"id": "n1",
"et": "Entrega",
"n": "Teste hidráulico",
"c": "Tanques cheios por 24 h sem vazamento.",
"m": "Teste com água e registro."
},
{
"id": "n2",
"et": "Entrega",
"n": "Partida, treinamento e documentos",
"c": "Partida assistida, operadores treinados; manuais, ART e licença ambiental de operação entregues.",
"m": "Conferência dos documentos."
},
{
"id": "n3",
"et": "Entrega",
"n": "Qualidade do efluente",
"c": "Análises do efluente tratado atendendo aos limites da licença ambiental.",
"m": "Laudo de laboratório."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Equipamentos e quantidades conforme planilha e projeto.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Área da ETE limpa, sem sobras de montagem.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_vedac",
"n": "Vedações, coberta e impermeabilização",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Estrutura liberada",
"c": "Vigas/pilares concluídos e desformados antes da alvenaria.",
"m": "Inspeção visual."
},
{
"id": "e1",
"et": "Execução",
"n": "Alvenaria",
"c": "Prumo e nível com desvio ≤ 3 mm em 2 m; vergas e contravergas; encunhamento após 7 dias.",
"m": "Prumo, nível e régua."
},
{
"id": "e2",
"et": "Execução",
"n": "Impermeabilização",
"c": "Sistema do projeto aplicado nas áreas indicadas.",
"m": "Teste de estanqueidade com lâmina d’água por 72 h."
},
{
"id": "e3",
"et": "Execução",
"n": "Coberta",
"c": "Inclinação, fixação e sobreposição das telhas conforme fabricante; rufos e calhas.",
"m": "Inspeção e teste com mangueira."
},
{
"id": "n1",
"et": "Entrega",
"n": "Estanqueidade",
"c": "Sem infiltração em paredes e coberta após chuva ou teste.",
"m": "Vistoria após chuva/teste."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Áreas de alvenaria, coberta e impermeabilização conforme projeto.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Sem argamassa escorrida nem restos de material.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_painel",
"n": "Painéis pré-fabricados de concreto (paredes e lajes)",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Recebimento dos painéis",
"c": "Dimensões ±5 mm, sem trincas ou quinas quebradas; nota fiscal e laudo do fabricante.",
"m": "Trena e inspeção de cada lote."
},
{
"id": "e1",
"et": "Execução",
"n": "Montagem",
"c": "Painéis no prumo e alinhados (desvio ≤ 3 mm em 2 m), apoiados e travados conforme projeto.",
"m": "Prumo, nível e régua."
},
{
"id": "e2",
"et": "Execução",
"n": "Ligações e juntas",
"c": "Ligações (solda/grauteamento) completas; juntas de 1 cm seladas.",
"m": "Inspeção visual."
},
{
"id": "n1",
"et": "Entrega",
"n": "Estabilidade e acabamento",
"c": "Peças firmes, sem trincas após a montagem; juntas uniformes.",
"m": "Teste manual e inspeção."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Áreas de paredes e lajes montadas conforme planilha (m²).",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Sem sobras de graute, solda ou embalagens.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_ele",
"n": "Elétrica externa e iluminação",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Valas e eletrodutos",
"c": "Eletrodutos enterrados na profundidade do projeto, com fita de aviso; caixas de passagem com tampa e drenagem.",
"m": "Inspeção antes do reaterro."
},
{
"id": "e1",
"et": "Execução",
"n": "Cabos e identificação",
"c": "Cabos com seção de projeto, identificados nas duas pontas.",
"m": "Conferência com o diagrama."
},
{
"id": "e2",
"et": "Execução",
"n": "Quadros",
"c": "Disjuntores, DR e DPS conforme diagrama; quadros identificados e fechados.",
"m": "Inspeção e teste do DR."
},
{
"id": "e3",
"et": "Execução",
"n": "Postes e luminárias",
"c": "Postes no prumo e engastados conforme projeto; luminárias fixadas e direcionadas.",
"m": "Prumo e inspeção."
},
{
"id": "n1",
"et": "Entrega",
"n": "Testes elétricos",
"c": "Resistência de isolamento ≥ 1 MΩ (NBR 5410); aterramento com a resistência do projeto.",
"m": "Megômetro e terrômetro, com relatório."
},
{
"id": "n2",
"et": "Entrega",
"n": "Funcionamento da iluminação",
"c": "Todas as luminárias acendem; comando (fotocélula/temporizador) funcionando.",
"m": "Teste noturno acompanhado pelo fiscal."
},
{
"id": "n3",
"et": "Entrega",
"n": "Subestação (onde houver)",
"c": "Aprovada pela concessionária, com ensaios e ART.",
"m": "Conferência dos documentos."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidades de eletrodutos, cabos, postes e luminárias conforme planilha.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Caixas fechadas, sem fios expostos nem sobras de cabo.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "i_conc",
"n": "Concertina e segurança perimetral",
"itens": [
{
"id": "e1",
"et": "Execução",
"n": "Fixação da concertina",
"c": "Espiral de 300 mm contínua, presa aos suportes a cada intervalo do projeto, sem vãos.",
"m": "Inspeção ao longo de todo o perímetro."
},
{
"id": "n1",
"et": "Entrega",
"n": "Continuidade",
"c": "Nenhum trecho solto ou interrompido.",
"m": "Percorrer o muro com o fiscal."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Metros de concertina conforme planilha.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Sem sobras de arame no entorno.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "piso",
"n": "Piso e rodapé",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Contrapiso nivelado e curado",
"c": "Cota e caimentos conforme projeto (áreas molhadas ≥ 0,5% para o ralo); sem som cavo nem fissuras.",
"m": "Nível ou laser, régua de 2 m e percussão."
},
{
"id": "p2",
"et": "Pré-requisito",
"n": "Impermeabilização testada (onde houver)",
"c": "Lâmina d'água por 72 h sem vazamento; impermeabilização sobe ≥ 30 cm no box.",
"m": "Conferir o registro do teste de estanqueidade."
},
{
"id": "p3",
"et": "Pré-requisito",
"n": "Material e paginação conferidos",
"c": "Peça, classe de abrasão (PEI), antiderrapante em áreas molhadas e rampas, lote e tonalidade conforme especificação.",
"m": "Conferir caixas e projeto de paginação."
},
{
"id": "e1",
"et": "Execução",
"n": "Assentamento e juntas",
"c": "Argamassa e dupla colagem conforme o formato; juntas uniformes; juntas de movimentação conforme NBR 13753.",
"m": "Trena e inspeção visual durante a execução."
},
{
"id": "e2",
"et": "Execução",
"n": "Caimento para ralos (onde houver)",
"c": "Toda a água escoa para o ralo, sem empoçamento.",
"m": "Jogar um balde de água; após 10 min não pode haver poça."
},
{
"id": "n1",
"et": "Entrega",
"n": "Aderência (som cavo)",
"c": "Nenhuma peça com som cavo, trinca ou lascamento.",
"m": "Percussão em 100% das peças."
},
{
"id": "n2",
"et": "Entrega",
"n": "Planeza e dentes",
"c": "Planeza ≤ 3 mm em 2 m; dente ≤ 1 mm (≤ 0,5 mm em rota acessível).",
"m": "Régua de 2 m e calibre de folga."
},
{
"id": "n3",
"et": "Entrega",
"n": "Rodapé",
"c": "Altura uniforme conforme projeto, firme, alinhado, juntas coincidindo com o piso e sem frestas na parede.",
"m": "Inspeção visual e percussão."
},
{
"id": "n4",
"et": "Entrega",
"n": "Soleiras e transições",
"c": "Desnível ≤ 5 mm; entre 5 e 20 mm só com chanfro 1:2 (NBR 9050); soleiras íntegras e firmes.",
"m": "Régua e trena."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no ambiente confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Serviço sem sujeira, respingos ou peças desalinhadas.",
"m": "Inspeção visual a 1 m, com luz natural ou rasante."
}
]
},
{
"id": "revest",
"n": "Revestimento cerâmico de parede",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Base (emboço) pronta e curada",
"c": "Emboço curado (≥ 14 dias ou conforme projeto), sem som cavo; prumo ≤ 3 mm em 2 m.",
"m": "Percussão com martelo de borracha; régua e prumo."
},
{
"id": "p2",
"et": "Pré-requisito",
"n": "Instalações embutidas e impermeabilização concluídas",
"c": "Pontos hidráulicos e elétricos testados e na posição do projeto; impermeabilização das áreas molhadas liberada.",
"m": "Conferir FVS e registros de estanqueidade."
},
{
"id": "p3",
"et": "Pré-requisito",
"n": "Material e paginação conferidos",
"c": "Peça, lote e tonalidade conforme especificação; paginação aprovada, cortes simétricos e ≥ ½ peça nos cantos.",
"m": "Conferir caixas (lote e tonalidade) e o projeto de paginação."
},
{
"id": "e1",
"et": "Execução",
"n": "Assentamento com argamassa colante",
"c": "Argamassa AC-II/AC-III conforme especificação; dupla colagem em peças > 900 cm²; ≥ 90% de cobertura no tardoz.",
"m": "Remover 1 peça recém-assentada por pano e verificar a cobertura."
},
{
"id": "e2",
"et": "Execução",
"n": "Juntas e alinhamento",
"c": "Juntas uniformes (com espaçadores) e alinhadas; desvio ≤ 2 mm em 2 m.",
"m": "Linha ou régua e trena."
},
{
"id": "e3",
"et": "Execução",
"n": "Rejuntamento",
"c": "Após ≥ 72 h do assentamento; juntas totalmente preenchidas, sem falhas ou fissuras; cor conforme projeto.",
"m": "Inspeção visual peça a peça."
},
{
"id": "n1",
"et": "Entrega",
"n": "Aderência (som cavo)",
"c": "Nenhuma peça com som cavo; peça trincada ou lascada = NC.",
"m": "Percussão em 100% das peças com martelo de borracha (NBR 13755)."
},
{
"id": "n2",
"et": "Entrega",
"n": "Prumo e planeza",
"c": "Prumo ≤ 2 mm em 2 m; dente entre peças ≤ 1 mm.",
"m": "Régua de 2 m e prumo."
},
{
"id": "n3",
"et": "Entrega",
"n": "Recortes, cantoneiras e encontros",
"c": "Recortes sem trincas e cobertos por espelhos e canoplas; cantos com cantoneira ou meia-esquadria conforme projeto.",
"m": "Inspeção visual."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no ambiente confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Serviço sem sujeira, respingos ou peças desalinhadas.",
"m": "Inspeção visual a 1 m, com luz natural ou rasante."
}
]
},
{
"id": "esq",
"n": "Portas e janelas",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Vãos conferidos",
"c": "Dimensões e prumo dos vãos conforme projeto (± 5 mm); vergas e contravergas executadas.",
"m": "Trena e prumo."
},
{
"id": "p2",
"et": "Pré-requisito",
"n": "Esquadria conforme o quadro de esquadrias",
"c": "Tipologia, dimensões, acabamento, vidro e ferragens conforme o código do projeto (PM, JA…).",
"m": "Conferir peça a peça com o quadro de esquadrias."
},
{
"id": "e1",
"et": "Execução",
"n": "Fixação, prumo e esquadro",
"c": "Marcos e batentes em prumo e esquadro (≤ 2 mm em 2 m), fixados conforme o fabricante.",
"m": "Prumo, esquadro e trena."
},
{
"id": "e2",
"et": "Execução",
"n": "Vedação do perímetro (janelas)",
"c": "Selante contínuo no perímetro externo, sem falhas.",
"m": "Inspeção visual externa."
},
{
"id": "n1",
"et": "Entrega",
"n": "Funcionamento",
"c": "Todas as folhas abrem e fecham sem esforço e sem raspar; folga uniforme ≤ 3 mm; fechaduras, trincos e dobradiças funcionando com todas as chaves.",
"m": "Abrir e fechar 3 vezes cada folha; testar todas as chaves."
},
{
"id": "n2",
"et": "Entrega",
"n": "Estanqueidade (janelas)",
"c": "Sem entrada de água pelo caixilho.",
"m": "Jato de mangueira por 10 min na face externa."
},
{
"id": "n3",
"et": "Entrega",
"n": "Vidros",
"c": "Íntegros, sem riscos, lascas ou manchas; tipo e espessura conforme especificação; baguetes firmes.",
"m": "Inspeção visual."
},
{
"id": "n4",
"et": "Entrega",
"n": "Acessibilidade (onde houver)",
"c": "Rota acessível: vão livre ≥ 80 cm, maçaneta de alavanca entre 0,80 e 1,10 m; puxador horizontal na porta do sanitário PNE (NBR 9050).",
"m": "Trena."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no ambiente confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Serviço sem sujeira, respingos ou peças desalinhadas.",
"m": "Inspeção visual a 1 m, com luz natural ou rasante."
}
]
},
{
"id": "elet",
"n": "Elétrica aparente e iluminação",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Circuitos testados e identificados no quadro",
"c": "Disjuntores identificados conforme diagrama; DR nas áreas molhadas; isolamento testado.",
"m": "Conferir o quadro e o registro de testes."
},
{
"id": "e1",
"et": "Execução",
"n": "Tomadas e interruptores instalados",
"c": "Alturas conforme projeto; espelhos nivelados e encostados na parede; tomadas padrão NBR 14136, identificadas quando 220 V.",
"m": "Trena e nível."
},
{
"id": "e2",
"et": "Execução",
"n": "Luminárias instaladas",
"c": "Modelo e posição conforme projeto luminotécnico; firmes, alinhadas e centralizadas nos recortes.",
"m": "Inspeção visual e trena."
},
{
"id": "n1",
"et": "Entrega",
"n": "Teste de todas as tomadas",
"c": "100% das tomadas com tensão correta, fase, neutro e terra.",
"m": "Testador de tomadas ou multímetro em cada ponto."
},
{
"id": "n2",
"et": "Entrega",
"n": "Teste de interruptores e iluminação",
"c": "Cada interruptor comanda o ponto certo; todas as lâmpadas acendem, sem cintilação.",
"m": "Acionar um a um."
},
{
"id": "n3",
"et": "Entrega",
"n": "Iluminação de emergência (onde houver)",
"c": "Acende ao faltar energia e mantém a autonomia de projeto (≥ 1 h).",
"m": "Desligar o disjuntor do circuito e cronometrar."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no ambiente confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Serviço sem sujeira, respingos ou peças desalinhadas.",
"m": "Inspeção visual a 1 m, com luz natural ou rasante."
}
]
},
{
"id": "loucas",
"n": "Louças, metais e acessórios",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Pontos de água e esgoto testados",
"c": "Estanqueidade testada; pontos nas alturas e posições do projeto.",
"m": "Conferir os registros de teste e medir com trena."
},
{
"id": "e1",
"et": "Execução",
"n": "Fixação das louças",
"c": "Bacias, lavatórios e cubas firmes (não se movem ao forçar), nivelados, com vedação contínua na base.",
"m": "Forçar lateralmente com a mão; nível."
},
{
"id": "e2",
"et": "Execução",
"n": "Ligações flexíveis e sifões",
"c": "Sem vazamento; sifões com fecho hídrico.",
"m": "Papel seco sob as conexões após uso."
},
{
"id": "n1",
"et": "Entrega",
"n": "Registros — acabamento e funcionamento",
"c": "Todos os registros abrem e fecham por completo, cortam totalmente a água no ponto atendido e não vazam na haste nem na canopla.",
"m": "Fechar o registro, abrir o ponto (não pode sair água), reabrir e conferir a vazão."
},
{
"id": "n2",
"et": "Entrega",
"n": "Torneiras e chuveiros",
"c": "Vazão adequada, sem respingos; sem pingar com o ponto fechado.",
"m": "Abrir cada ponto por 1 min e observar."
},
{
"id": "n3",
"et": "Entrega",
"n": "Descargas",
"c": "Acionamento completo; sem fluxo contínuo para a bacia após o ciclo.",
"m": "Acionar 3 vezes; papel seco na parede da bacia por 5 min."
},
{
"id": "n4",
"et": "Entrega",
"n": "Ralos e escoamento",
"c": "Escoamento livre, sem retorno de odor; grelhas firmes.",
"m": "Jogar um balde de água em cada ralo."
},
{
"id": "n5",
"et": "Entrega",
"n": "Acessórios",
"c": "Papeleira, saboneteira, toalheiro, espelho e barras firmes, nivelados e nas alturas do projeto.",
"m": "Trena e teste manual."
},
{
"id": "n6",
"et": "Entrega",
"n": "Sanitário acessível (onde houver)",
"c": "Barras de apoio, bacia a 0,43–0,45 m com assento e lavatório conforme NBR 9050.",
"m": "Trena."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no ambiente confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Serviço sem sujeira, respingos ou peças desalinhadas.",
"m": "Inspeção visual a 1 m, com luz natural ou rasante."
}
]
},
{
"id": "pint",
"n": "Pintura",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Base preparada",
"c": "Superfície seca, sem fissuras, umidade ou eflorescência; massa lixada e sem pó.",
"m": "Luz rasante; passar a mão (não pode soltar pó)."
},
{
"id": "p2",
"et": "Pré-requisito",
"n": "Tinta e cor conforme especificação",
"c": "Tipo, linha e cor conforme projeto; produto dentro da validade.",
"m": "Conferir as latas."
},
{
"id": "e1",
"et": "Execução",
"n": "Selador ou fundo aplicado",
"c": "Aplicado em toda a área antes da tinta.",
"m": "Inspeção durante a execução."
},
{
"id": "e2",
"et": "Execução",
"n": "Demãos de acabamento",
"c": "Mínimo de 2 demãos (ou conforme fabricante), respeitando o intervalo entre demãos.",
"m": "Acompanhar a execução."
},
{
"id": "n1",
"et": "Entrega",
"n": "Uniformidade e cobertura",
"c": "Sem manchas, marcas de rolo, escorridos, bolhas ou falhas.",
"m": "Observar a 1 m com luz natural e rasante."
},
{
"id": "n2",
"et": "Entrega",
"n": "Recortes e arestas",
"c": "Linhas retas nos encontros com teto, rodapé, esquadrias e espelhos; sem tinta nas superfícies vizinhas.",
"m": "Inspeção visual."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no ambiente confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Serviço sem sujeira, respingos ou peças desalinhadas.",
"m": "Inspeção visual a 1 m, com luz natural ou rasante."
}
]
},
{
"id": "i_banc",
"n": "Bancadas, cubas e prateleiras em inox",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Pontos de água e esgoto",
"c": "Pontos na posição do detalhe e testados.",
"m": "Conferência com o projeto."
},
{
"id": "e1",
"et": "Execução",
"n": "Fixação e nível",
"c": "Bancadas niveladas (±2 mm), firmes, nas alturas do detalhe.",
"m": "Nível e teste manual."
},
{
"id": "e2",
"et": "Execução",
"n": "Cubas e vedação",
"c": "Cubas embutidas e vedadas com silicone; sifões sem vazamento.",
"m": "Teste com água."
},
{
"id": "n1",
"et": "Entrega",
"n": "Uso",
"c": "Água escoa toda para a cuba; sem cantos vivos ou rebarbas.",
"m": "Teste com água e passar a mão nas bordas."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Metros de bancada e quantidade de cubas conforme planilha.",
"m": "Medição topográfica, trena ou contagem no local, conferida com a planilha de licitação e o boletim de medição."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Inox limpo, sem película protetora nem manchas.",
"m": "Inspeção visual no local, com fotos de antes e depois."
}
]
},
{
"id": "limpeza",
"n": "Limpeza final",
"itens": [
{
"id": "e1",
"et": "Execução",
"n": "Entulho e sobras removidos",
"c": "Nenhum resíduo, embalagem ou material de obra no ambiente.",
"m": "Inspeção visual."
},
{
"id": "n1",
"et": "Entrega",
"n": "Pisos e revestimentos",
"c": "Sem respingos de tinta, argamassa ou rejunte; limpeza com produto adequado ao material (sem ácido em porcelanato).",
"m": "Inspeção visual."
},
{
"id": "n2",
"et": "Entrega",
"n": "Vidros, esquadrias e ferragens",
"c": "Sem etiquetas, fitas, respingos ou marcas.",
"m": "Inspeção visual."
},
{
"id": "n3",
"et": "Entrega",
"n": "Louças, metais e luminárias",
"c": "Limpos, sem resíduos de silicone ou poeira.",
"m": "Inspeção visual."
},
{
"id": "n4",
"et": "Entrega",
"n": "Ambiente pronto para uso",
"c": "Pode ser entregue sem nova limpeza.",
"m": "Inspeção final com o responsável da empreiteira."
}
]
}
],
"setores": [
{
"id": "itq-norte-pit-03",
"n": "PIT-03",
"v": "itq-norte",
"svc": [
"i_banc",
"i_painel",
"limpeza"
],
"p": "272,220 706,220 706,600 272,600",
"x": 489.0,
"y": 410.0
},
{
"id": "itq-norte-pit-04",
"n": "PIT-04",
"v": "itq-norte",
"svc": [
"i_banc",
"i_painel",
"limpeza"
],
"p": "858,218 1294,218 1294,600 858,600",
"x": 1076.0,
"y": 409.0
},
{
"id": "itq-norte-pit-05",
"n": "PIT-05",
"v": "itq-norte",
"svc": [
"i_banc",
"i_painel",
"limpeza"
],
"p": "1445,216 1858,216 1858,600 1445,600",
"x": 1651.5,
"y": 408.0
},
{
"id": "itq-norte-castelo-d-agua-e-caixa-de-registro-pit-03",
"n": "Castelo d’água e caixa de registro — PIT-03",
"v": "itq-norte",
"svc": [
"i_estr",
"i_agua"
],
"r": "Castelo PIT-03",
"p": "600,632 690,632 690,662 600,662",
"x": 645.0,
"y": 647.0
},
{
"id": "itq-norte-castelo-d-agua-e-caixa-de-registro-pit-04",
"n": "Castelo d’água e caixa de registro — PIT-04",
"v": "itq-norte",
"svc": [
"i_estr",
"i_agua"
],
"r": "Castelo PIT-04",
"p": "1186,630 1274,630 1274,660 1186,660",
"x": 1230.0,
"y": 645.0
},
{
"id": "itq-norte-castelo-d-agua-e-caixa-de-registro-pit-05",
"n": "Castelo d’água e caixa de registro — PIT-05",
"v": "itq-norte",
"svc": [
"i_estr",
"i_agua"
],
"r": "Castelo PIT-05",
"p": "1772,628 1858,628 1858,658 1772,658",
"x": 1815.0,
"y": 643.0
},
{
"id": "itq-norte-coletor-norte-pv-36-a-pv-37",
"n": "Coletor norte — PV-36 a PV-37",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "258,208 425,208",
"x": 341.5,
"y": 208.0,
"ly": 199.0,
"m": 79.6,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-norte-pv-37-a-pv-38",
"n": "Coletor norte — PV-37 a PV-38",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "425,208 558,207",
"x": 491.5,
"y": 207.5,
"ly": 198.5,
"m": 63.4,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-norte-pv-38-a-pv-39",
"n": "Coletor norte — PV-38 a PV-39",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "558,207 648,207",
"x": 603.0,
"y": 207.0,
"ly": 198.0,
"m": 42.9,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-norte-pv-39-a-pv-40",
"n": "Coletor norte — PV-39 a PV-40",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "648,207 756,208",
"x": 702.0,
"y": 207.5,
"ly": 198.5,
"m": 51.5,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-norte-pv-40-a-pv-41",
"n": "Coletor norte — PV-40 a PV-41",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "756,208 881,207",
"x": 818.5,
"y": 207.5,
"ly": 198.5,
"m": 59.6,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-norte-pv-41-a-pv-42",
"n": "Coletor norte — PV-41 a PV-42",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "881,207 1007,205",
"x": 944.0,
"y": 206.0,
"ly": 197.0,
"m": 60.0,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-norte-pv-42-a-pv-43",
"n": "Coletor norte — PV-42 a PV-43",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "1007,205 1136,205",
"x": 1071.5,
"y": 205.0,
"ly": 196.0,
"m": 61.5,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-norte-pv-43-a-pv-44",
"n": "Coletor norte — PV-43 a PV-44",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "1136,205 1309,204",
"x": 1222.5,
"y": 204.5,
"ly": 195.5,
"m": 82.4,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-norte-pv-44-a-pv-45",
"n": "Coletor norte — PV-44 a PV-45",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "1309,204 1365,204",
"x": 1337.0,
"y": 204.0,
"ly": 195.0,
"m": 26.7,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-norte-pv-45-a-pv-46",
"n": "Coletor norte — PV-45 a PV-46",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "1365,204 1424,204",
"x": 1394.5,
"y": 204.0,
"ly": 195.0,
"m": 28.1,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-norte-pv-46-a-pv-47",
"n": "Coletor norte — PV-46 a PV-47",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "1424,204 1576,203",
"x": 1500.0,
"y": 203.5,
"ly": 194.5,
"m": 72.4,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-norte-pv-47-a-pv-48",
"n": "Coletor norte — PV-47 a PV-48",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "1576,203 1729,202",
"x": 1652.5,
"y": 202.5,
"ly": 193.5,
"m": 72.9,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-norte-pv-48-a-limite-da-prancha",
"n": "Coletor norte — PV-48 a limite da prancha",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "1729,202 1858,201",
"x": 1793.5,
"y": 201.5,
"ly": 192.5,
"m": 61.5,
"grupo": "Coletor norte"
},
{
"id": "itq-norte-coletor-oeste-pit-03-pv-36-a-novo-executar",
"n": "Coletor oeste PIT-03 — PV-36 a novo (executar)",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "258,208 259,280",
"x": 258.5,
"y": 244.0,
"ly": 235.0,
"m": 34.3,
"grupo": "Coletor oeste PIT-03"
},
{
"id": "itq-norte-coletor-oeste-pit-03-novo-executar-a-pv-35",
"n": "Coletor oeste PIT-03 — novo (executar) a PV-35",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "259,280 260,375",
"x": 259.5,
"y": 327.5,
"ly": 318.5,
"m": 45.3,
"grupo": "Coletor oeste PIT-03"
},
{
"id": "itq-norte-coletor-oeste-pit-03-pv-35-a-pv-03",
"n": "Coletor oeste PIT-03 — PV-35 a PV-03",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "260,375 262,524",
"x": 261.0,
"y": 449.5,
"ly": 440.5,
"m": 71.0,
"grupo": "Coletor oeste PIT-03"
},
{
"id": "itq-norte-coletor-oeste-pit-03-pv-03-a-pv-04",
"n": "Coletor oeste PIT-03 — PV-03 a PV-04",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "262,524 265,641",
"x": 263.5,
"y": 582.5,
"ly": 573.5,
"m": 55.8,
"grupo": "Coletor oeste PIT-03"
},
{
"id": "itq-norte-coletor-sul-pit-03-pv-04-a-pv-05",
"n": "Coletor sul PIT-03 — PV-04 a PV-05",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "265,641 388,641",
"x": 326.5,
"y": 641.0,
"ly": 632.0,
"m": 58.6,
"grupo": "Coletor sul PIT-03"
},
{
"id": "itq-norte-coletor-sul-pit-03-pv-05-a-pv-06",
"n": "Coletor sul PIT-03 — PV-05 a PV-06",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "388,641 562,641",
"x": 475.0,
"y": 641.0,
"ly": 632.0,
"m": 82.9,
"grupo": "Coletor sul PIT-03"
},
{
"id": "itq-norte-coletor-sul-pit-03-pv-06-a-pv-07",
"n": "Coletor sul PIT-03 — PV-06 a PV-07",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "562,641 680,640",
"x": 621.0,
"y": 640.5,
"ly": 631.5,
"m": 56.2,
"grupo": "Coletor sul PIT-03"
},
{
"id": "itq-norte-coletor-sul-pit-03-pv-07-a-pv-08",
"n": "Coletor sul PIT-03 — PV-07 a PV-08",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "680,640 803,641",
"x": 741.5,
"y": 640.5,
"ly": 631.5,
"m": 58.6,
"grupo": "Coletor sul PIT-03"
},
{
"id": "itq-norte-emissario-pv-08-a-pv-09",
"n": "Emissário — PV-08 a PV-09",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "803,641 900,803",
"x": 851.5,
"y": 722.0,
"ly": 713.0,
"m": 90.0,
"grupo": "Emissário"
},
{
"id": "itq-norte-emissario-pv-09-a-limite-da-prancha",
"n": "Emissário — PV-09 a limite da prancha",
"v": "itq-norte",
"svc": [
"i_esg"
],
"l": "900,803 925,858",
"x": 912.5,
"y": 830.5,
"ly": 821.5,
"m": 28.8,
"grupo": "Emissário"
},
{
"id": "itq-norte-adutora-rotula-ate-pit-03",
"n": "Adutora — rótula até PIT-03",
"v": "itq-norte",
"svc": [
"i_agua"
],
"r": "Adutora",
"l": "1395,858 1395,720 1380,690 680,688 680,662",
"x": 1102.8,
"y": 689.2,
"ly": 680.2,
"m": 427.6
},
{
"id": "itq-norte-adutora-ramal-pit-04",
"n": "Adutora — ramal PIT-04",
"v": "itq-norte",
"svc": [
"i_agua"
],
"r": "Ramal",
"l": "1268,689 1268,660",
"x": 1268.0,
"y": 674.5,
"ly": 690,
"m": 13.8,
"lx": 1305
},
{
"id": "itq-norte-adutora-ramal-pit-05",
"n": "Adutora — ramal PIT-05",
"v": "itq-norte",
"svc": [
"i_agua"
],
"r": "Ramal",
"l": "1410,690 1855,686 1855,658",
"x": 1646.5,
"y": 687.9,
"ly": 690,
"m": 225.3,
"lx": 1700
},
{
"id": "itq-norte-iluminacao-da-muralha-c-pit-03",
"n": "Iluminação da muralha C (PIT-03)",
"v": "itq-norte",
"svc": [
"i_ele"
],
"r": "Muralha C",
"l": "240,165 778,165 778,668 240,668 240,165",
"x": 778.0,
"y": 668.0,
"ring": 1,
"lx": 300,
"ly": 179,
"m": 991.9
},
{
"id": "itq-norte-iluminacao-da-muralha-d-pit-04",
"n": "Iluminação da muralha D (PIT-04)",
"v": "itq-norte",
"svc": [
"i_ele"
],
"r": "Muralha D",
"l": "790,163 1372,163 1372,668 790,668 790,163",
"x": 1372.0,
"y": 668.0,
"ring": 1,
"lx": 850,
"ly": 177,
"m": 1035.7
},
{
"id": "itq-norte-iluminacao-da-muralha-e-pit-05",
"n": "Iluminação da muralha E (PIT-05)",
"v": "itq-norte",
"svc": [
"i_ele"
],
"r": "Muralha E",
"l": "1388,162 1858,162 1858,668 1388,668 1388,162",
"x": 1858.0,
"y": 668.0,
"ring": 1,
"lx": 1448,
"ly": 176,
"m": 929.9
},
{
"id": "itq-sul-pit-02",
"n": "PIT-02",
"v": "itq-sul",
"svc": [
"i_banc",
"i_painel",
"limpeza"
],
"p": "152,32 570,32 604,152 202,246",
"x": 376.5,
"y": 92.0
},
{
"id": "itq-sul-pit-01",
"n": "PIT-01",
"v": "itq-sul",
"svc": [
"i_banc",
"i_painel",
"limpeza"
],
"p": "218,358 654,264 728,698 312,790",
"x": 477.0,
"y": 528.0
},
{
"id": "itq-sul-castelo-d-agua-pit-02",
"n": "Castelo d’água — PIT-02",
"v": "itq-sul",
"svc": [
"i_estr",
"i_agua"
],
"r": "Castelo PIT-02",
"p": "560,150 610,150 610,178 560,178",
"x": 585.0,
"y": 164.0
},
{
"id": "itq-sul-castelo-d-agua-pit-01",
"n": "Castelo d’água — PIT-01",
"v": "itq-sul",
"svc": [
"i_estr",
"i_agua"
],
"r": "Castelo PIT-01",
"p": "664,686 714,686 714,714 664,714",
"x": 689.0,
"y": 700.0
},
{
"id": "itq-sul-casa-de-bombas-e-reservatorio",
"n": "Casa de bombas e reservatório",
"v": "itq-sul",
"svc": [
"i_estr",
"i_vedac",
"piso",
"pint",
"esq",
"i_agua",
"i_ele"
],
"r": "Casa de bombas",
"p": "1010,636 1115,636 1115,722 1010,722",
"x": 1062.5,
"y": 679.0
},
{
"id": "itq-sul-coletor-oeste-pit-02-e-pit-01-pv-11-a-pv-12",
"n": "Coletor oeste PIT-02 e PIT-01 — PV-11 a PV-12",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "155,88 188,246",
"x": 171.5,
"y": 167.0,
"ly": 158.0,
"m": 78.0,
"grupo": "Coletor oeste PIT-02 e PIT-01"
},
{
"id": "itq-sul-coletor-oeste-pit-02-e-pit-01-pv-12-a-pv-26",
"n": "Coletor oeste PIT-02 e PIT-01 — PV-12 a PV-26",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "188,246 225,380",
"x": 206.5,
"y": 313.0,
"ly": 304.0,
"m": 67.1,
"grupo": "Coletor oeste PIT-02 e PIT-01"
},
{
"id": "itq-sul-coletor-oeste-pit-02-e-pit-01-pv-26-a-pv-27",
"n": "Coletor oeste PIT-02 e PIT-01 — PV-26 a PV-27",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "225,380 257,506",
"x": 241.0,
"y": 443.0,
"ly": 434.0,
"m": 62.8,
"grupo": "Coletor oeste PIT-02 e PIT-01"
},
{
"id": "itq-sul-coletor-oeste-pit-02-e-pit-01-pv-27-a-pv-28",
"n": "Coletor oeste PIT-02 e PIT-01 — PV-27 a PV-28",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "257,506 285,633",
"x": 271.0,
"y": 569.5,
"ly": 560.5,
"m": 62.8,
"grupo": "Coletor oeste PIT-02 e PIT-01"
},
{
"id": "itq-sul-coletor-oeste-pit-02-e-pit-01-pv-28-a-pv-29",
"n": "Coletor oeste PIT-02 e PIT-01 — PV-28 a PV-29",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "285,633 318,786",
"x": 301.5,
"y": 709.5,
"ly": 700.5,
"m": 75.6,
"grupo": "Coletor oeste PIT-02 e PIT-01"
},
{
"id": "itq-sul-coletor-pit-02-pv-12-a-pv-13",
"n": "Coletor PIT-02 — PV-12 a PV-13",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "188,246 335,212",
"x": 261.5,
"y": 229.0,
"ly": 220.0,
"m": 72.9,
"grupo": "Coletor PIT-02"
},
{
"id": "itq-sul-coletor-pit-02-pv-13-a-pv-14",
"n": "Coletor PIT-02 — PV-13 a PV-14",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "335,212 478,178",
"x": 406.5,
"y": 195.0,
"ly": 186.0,
"m": 71.0,
"grupo": "Coletor PIT-02"
},
{
"id": "itq-sul-coletor-pit-02-pv-14-a-pv-15",
"n": "Coletor PIT-02 — PV-14 a PV-15",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "478,178 617,148",
"x": 547.5,
"y": 163.0,
"ly": 154.0,
"m": 68.7,
"grupo": "Coletor PIT-02"
},
{
"id": "itq-sul-coletor-pit-02-pv-15-a-pv-16",
"n": "Coletor PIT-02 — PV-15 a PV-16",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "617,148 637,234",
"x": 627.0,
"y": 191.0,
"ly": 182.0,
"m": 42.6,
"grupo": "Coletor PIT-02"
},
{
"id": "itq-sul-coletor-leste-pit-01-pv-16-a-pv-17",
"n": "Coletor leste PIT-01 — PV-16 a PV-17",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "637,234 673,388",
"x": 655.0,
"y": 311.0,
"ly": 302.0,
"m": 76.4,
"grupo": "Coletor leste PIT-01"
},
{
"id": "itq-sul-coletor-leste-pit-01-pv-17-a-pv-18",
"n": "Coletor leste PIT-01 — PV-17 a PV-18",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "673,388 717,571",
"x": 695.0,
"y": 479.5,
"ly": 470.5,
"m": 90.9,
"grupo": "Coletor leste PIT-01"
},
{
"id": "itq-sul-coletor-sul-pv-29-a-pv-30",
"n": "Coletor sul — PV-29 a PV-30",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "318,786 465,752",
"x": 391.5,
"y": 769.0,
"ly": 760.0,
"m": 72.9,
"grupo": "Coletor sul"
},
{
"id": "itq-sul-coletor-sul-pv-30-a-pv-31",
"n": "Coletor sul — PV-30 a PV-31",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "465,752 490,853",
"x": 477.5,
"y": 802.5,
"ly": 793.5,
"m": 50.3,
"grupo": "Coletor sul"
},
{
"id": "itq-sul-coletor-sul-pv-31-a-pv-34",
"n": "Coletor sul — PV-31 a PV-34",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "490,853 625,945 805,898",
"x": 636.0,
"y": 942.1,
"ly": 933.1,
"m": 168.8,
"grupo": "Coletor sul"
},
{
"id": "itq-sul-coletor-adm-geral-pv-18-a-pv-19",
"n": "Coletor ADM geral — PV-18 a PV-19",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "717,571 803,579",
"x": 760.0,
"y": 575.0,
"ly": 566.0,
"m": 41.7,
"grupo": "Coletor ADM geral"
},
{
"id": "itq-sul-coletor-adm-geral-pv-19-a-pv-20",
"n": "Coletor ADM geral — PV-19 a PV-20",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "803,579 950,543",
"x": 876.5,
"y": 561.0,
"ly": 552.0,
"m": 73.1,
"grupo": "Coletor ADM geral"
},
{
"id": "itq-sul-coletor-adm-geral-pv-20-a-pv-21",
"n": "Coletor ADM geral — PV-20 a PV-21",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "950,543 1082,513",
"x": 1016.0,
"y": 528.0,
"ly": 519.0,
"m": 65.4,
"grupo": "Coletor ADM geral"
},
{
"id": "itq-sul-coletor-adm-geral-pv-21-a-pv-22",
"n": "Coletor ADM geral — PV-21 a PV-22",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "1082,513 1105,590",
"x": 1093.5,
"y": 551.5,
"ly": 542.5,
"m": 38.8,
"grupo": "Coletor ADM geral"
},
{
"id": "itq-sul-coletor-adm-geral-pv-22-a-pv-23",
"n": "Coletor ADM geral — PV-22 a PV-23",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "1105,590 1120,663",
"x": 1112.5,
"y": 626.5,
"ly": 617.5,
"m": 36.0,
"grupo": "Coletor ADM geral"
},
{
"id": "itq-sul-coletor-adm-geral-pv-23-a-pv-24",
"n": "Coletor ADM geral — PV-23 a PV-24",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "1120,663 1137,735",
"x": 1128.5,
"y": 699.0,
"ly": 690.0,
"m": 35.7,
"grupo": "Coletor ADM geral"
},
{
"id": "itq-sul-coletor-adm-geral-pv-24-a-pv-25",
"n": "Coletor ADM geral — PV-24 a PV-25",
"v": "itq-sul",
"svc": [
"i_esg"
],
"l": "1137,735 1155,800",
"x": 1146.0,
"y": 767.5,
"ly": 758.5,
"m": 32.6,
"grupo": "Coletor ADM geral"
},
{
"id": "itq-sul-adutora-casa-de-bombas-ate-a-via-principal",
"n": "Adutora — casa de bombas até a via principal",
"v": "itq-sul",
"svc": [
"i_agua"
],
"r": "Adutora",
"l": "1040,650 1013,523 866,555",
"x": 1002.9,
"y": 525.2,
"ly": 548,
"m": 135.4,
"lx": 925
},
{
"id": "itq-sul-adutora-ramal-pit-01",
"n": "Adutora — ramal PIT-01",
"v": "itq-sul",
"svc": [
"i_agua"
],
"r": "Ramal",
"l": "866,555 689,700",
"x": 777.5,
"y": 627.5,
"ly": 618.5,
"m": 110.5
},
{
"id": "itq-sul-adutora-tronco-norte-pit-02-e-pits-03-04-05",
"n": "Adutora — tronco norte (PIT-02 e PITs 03/04/05)",
"v": "itq-sul",
"svc": [
"i_agua"
],
"r": "Adutora",
"l": "866,555 764,81 752,2",
"x": 806.6,
"y": 278.9,
"ly": 269.9,
"m": 272.8
},
{
"id": "itq-sul-adutora-ramal-pit-02",
"n": "Adutora — ramal PIT-02",
"v": "itq-sul",
"svc": [
"i_agua"
],
"r": "Ramal",
"l": "774,128 585,164",
"x": 679.5,
"y": 146.0,
"ly": 137.0,
"m": 92.9
},
{
"id": "itq-sul-iluminacao-da-muralha-a-pit-01",
"n": "Iluminação da muralha A (PIT-01)",
"v": "itq-sul",
"svc": [
"i_ele"
],
"r": "Muralha A",
"l": "200,350 662,250 742,706 298,806 200,350",
"x": 740.8,
"y": 699.0,
"ring": 1,
"lx": 260,
"ly": 364,
"m": 897.0
},
{
"id": "itq-sul-iluminacao-da-muralha-b-pit-02",
"n": "Iluminação da muralha B (PIT-02)",
"v": "itq-sul",
"svc": [
"i_ele"
],
"r": "Muralha B",
"l": "140,4 586,4 622,156 194,262 140,4",
"x": 572.3,
"y": 168.3,
"ring": 1,
"lx": 200,
"ly": 18,
"m": 631.1
},
{
"id": "itq-sul-iluminacao-da-muralha-f-adm-geral",
"n": "Iluminação da muralha F (ADM geral)",
"v": "itq-sul",
"svc": [
"i_ele"
],
"r": "Muralha F",
"l": "940,470 1196,470 1196,862 940,862 940,470",
"x": 1196.0,
"y": 862.0,
"ring": 1,
"lx": 1000,
"ly": 484,
"m": 626.0
},
{
"id": "itq-voc-trecho-0-00-a-3-00-talude-ne-retaludamento-e",
"n": "Trecho 0+00 a 3+00 — talude NE (retaludamento e geomanta)",
"v": "itq-voc",
"svc": [
"i_terra",
"i_prot",
"i_dreno",
"i_canal"
],
"r": "0+00 a 3+00",
"p": "340,110 500,30 800,260 700,395 635,380 550,385 450,250",
"x": 545.3,
"y": 180.0
},
{
"id": "itq-voc-trecho-3-00-a-5-10-solo-grampeado",
"n": "Trecho 3+00 a 5+10 — solo grampeado",
"v": "itq-voc",
"svc": [
"i_terra",
"i_prot",
"i_dreno",
"i_canal",
"i_grampo"
],
"r": "3+00 a 5+10 · grampeado",
"p": "495,450 550,385 635,380 700,395 745,375 795,440 785,520 720,595 600,620 530,580 460,490",
"x": 629.3,
"y": 505.0
},
{
"id": "itq-voc-trecho-5-10-a-8-10-talude-so-retaludamento-e",
"n": "Trecho 5+10 a 8+10 — talude SO (retaludamento e geomanta)",
"v": "itq-voc",
"svc": [
"i_terra",
"i_prot",
"i_dreno",
"i_canal"
],
"r": "5+10 a 8+10",
"p": "65,240 200,105 280,185 385,240 465,345 495,415 500,455 320,590 250,500 150,400",
"x": 306.1,
"y": 372.5
},
{
"id": "itq-voc-fundo-da-vocoroca-canal-e-drenos",
"n": "Fundo da voçoroca — canal e drenos",
"v": "itq-voc",
"svc": [
"i_terra",
"i_dreno",
"i_canal"
],
"r": "Fundo",
"p": "200,105 340,115 450,250 550,385 495,415 465,345 385,240 280,185",
"x": 457.0,
"y": 297.5
},
{
"id": "itq-voc-canaleta-de-crista-lado-so",
"n": "Canaleta de crista — lado SO",
"v": "itq-voc",
"svc": [
"i_canal"
],
"r": "Canaleta",
"l": "322,586 500,452",
"x": 411.0,
"y": 519.0,
"ly": 510.0,
"m": 28.3
},
{
"id": "itq-voc-canaleta-de-crista-lado-ne",
"n": "Canaleta de crista — lado NE",
"v": "itq-voc",
"svc": [
"i_canal"
],
"r": "Canaleta",
"l": "704,396 798,262",
"x": 751.0,
"y": 329.0,
"ly": 320.0,
"m": 20.8
},
{
"id": "itq-voc-area-de-aterro-material-da-contencao",
"n": "Área de aterro (material da contenção)",
"v": "itq-voc",
"svc": [
"i_terra"
],
"r": "Aterro",
"p": "795,550 875,590 830,835 775,820",
"x": 818.7,
"y": 705.0
},
{
"id": "itq-dren-drenagem-1-1-trecho-reto",
"n": "Drenagem 1.1 — trecho reto",
"v": "itq-dren",
"svc": [
"i_dren"
],
"r": "1.1 reto",
"l": "57,20 60,155 1015,155",
"x": 470.0,
"y": 155.0,
"ly": 146.0,
"m": 699.8
},
{
"id": "itq-dren-drenagem-1-1-curva-ate-o-lancamento",
"n": "Drenagem 1.1 — curva até o lançamento",
"v": "itq-dren",
"svc": [
"i_dren"
],
"r": "1.1 lançamento",
"l": "360,175 520,180 600,260 620,360",
"x": 539.5,
"y": 199.5,
"ly": 190.5,
"m": 240.9
},
{
"id": "itq-dren-drenagem-1-2-trecho-norte",
"n": "Drenagem 1.2 — trecho norte",
"v": "itq-dren",
"svc": [
"i_dren"
],
"r": "1.2 norte",
"l": "285,485 1060,485",
"x": 672.5,
"y": 485.0,
"ly": 476.0,
"m": 497.6
},
{
"id": "itq-dren-drenagem-1-2-trecho-oeste-ete",
"n": "Drenagem 1.2 — trecho oeste (ETE)",
"v": "itq-dren",
"svc": [
"i_dren"
],
"r": "1.2 oeste",
"l": "173,380 182,440 182,700 275,725 280,875",
"x": 182.0,
"y": 662.9,
"ly": 653.9,
"m": 364.1
},
{
"id": "itq-dren-drenagem-1-2-trecho-sul",
"n": "Drenagem 1.2 — trecho sul",
"v": "itq-dren",
"svc": [
"i_dren"
],
"r": "1.2 sul",
"l": "280,875 1060,875",
"x": 670.0,
"y": 875.0,
"ly": 866.0,
"m": 500.8
},
{
"id": "itq-ete-muro-da-ete-lado-oeste",
"n": "Muro da ETE — lado oeste",
"v": "itq-ete",
"svc": [
"i_estr",
"i_vedac",
"pint",
"i_conc"
],
"r": "Muro oeste",
"p": "76,38 102,38 102,1062 76,1062",
"x": 89.0,
"y": 550.0
},
{
"id": "itq-ete-muro-da-ete-lado-norte",
"n": "Muro da ETE — lado norte",
"v": "itq-ete",
"svc": [
"i_estr",
"i_vedac",
"pint",
"i_conc"
],
"r": "Muro norte",
"p": "76,32 498,32 498,60 76,60",
"x": 287.0,
"y": 46.0
},
{
"id": "itq-ete-muro-da-ete-lado-leste",
"n": "Muro da ETE — lado leste",
"v": "itq-ete",
"svc": [
"i_estr",
"i_vedac",
"pint",
"i_conc"
],
"r": "Muro leste",
"p": "478,32 506,32 506,1062 478,1062",
"x": 492.0,
"y": 547.0
},
{
"id": "itq-ete-muro-da-ete-lado-sul-e-portoes",
"n": "Muro da ETE — lado sul e portões",
"v": "itq-ete",
"svc": [
"i_estr",
"i_vedac",
"pint",
"esq",
"i_conc"
],
"r": "Muro sul e portões",
"p": "76,1038 506,1038 506,1072 76,1072",
"x": 291.0,
"y": 1055.0
},
{
"id": "itq-ete-area-interna-bases-da-ete-elevatoria-e-abrig",
"n": "Área interna — bases da ETE, elevatória e abrigo do soprador",
"v": "itq-ete",
"svc": [
"i_terra",
"i_estr",
"i_ete",
"i_esg",
"i_ele"
],
"r": "Bases da ETE, elevatória e soprador",
"p": "106,66 474,66 474,860 106,860",
"x": 290.0,
"y": 463.0
},
{
"id": "itq-ete-calcadas-e-passeios",
"n": "Calçadas e passeios",
"v": "itq-ete",
"svc": [
"piso",
"limpeza"
],
"r": "Calçadas",
"p": "106,980 474,980 474,1032 106,1032",
"x": 290.0,
"y": 1006.0
},
{
"id": "itq-adm-wc",
"n": "WC",
"v": "itq-adm",
"svc": [
"i_vedac",
"piso",
"revest",
"esq",
"elet",
"loucas",
"pint",
"limpeza"
],
"p": "75,55 163,55 163,153 75,153",
"x": 119.0,
"y": 104.0
},
{
"id": "itq-adm-vivencia",
"n": "Vivência",
"v": "itq-adm",
"svc": [
"i_vedac",
"piso",
"esq",
"elet",
"pint",
"limpeza"
],
"p": "170,55 277,55 277,153 170,153",
"x": 223.5,
"y": 104.0
},
{
"id": "itq-adm-sacada",
"n": "Sacada",
"v": "itq-adm",
"svc": [
"i_vedac",
"piso",
"pint",
"limpeza"
],
"p": "285,55 353,55 353,153 285,153",
"x": 319.0,
"y": 104.0
},
{
"id": "itq-adm-abrigo-dos-cmps",
"n": "Abrigo dos CMPs",
"v": "itq-adm",
"svc": [
"i_vedac",
"piso",
"esq",
"elet",
"pint",
"limpeza"
],
"p": "58,163 160,163 160,300 58,300",
"x": 109.0,
"y": 231.5
},
{
"id": "itq-adm-abrigo-do-soprador",
"n": "Abrigo do soprador",
"v": "itq-adm",
"svc": [
"i_vedac",
"piso",
"esq",
"elet",
"pint",
"limpeza"
],
"p": "167,163 353,163 353,300 167,300",
"x": 260.0,
"y": 231.5
}
],
"projetos": [
{
"id": "itq-prj-01",
"fixo": 1,
"disciplina": "Arquitetura",
"codigo": "ARQ-GERL-E-000",
"titulo": "Implantação geral e área da ETE",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-ARQ-GERL-E-000.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-02",
"fixo": 1,
"disciplina": "Arquitetura",
"codigo": "ARQ-ADMI-E-000",
"titulo": "Administrativo da ETE — planta de coberta, planta baixa, cortes e fachadas",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-ARQ-ADMI-E-000.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-03",
"fixo": 1,
"disciplina": "Arquitetura",
"codigo": "ARQ-CBOM-E-000",
"titulo": "Casa de bombas",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-ARQ-CBOM-E-000.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-04",
"fixo": 1,
"disciplina": "Outros",
"codigo": "TOP-GERL-E-000",
"titulo": "Levantamento topográfico — folha 1",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-TOP-GERL-E-000.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-05",
"fixo": 1,
"disciplina": "Outros",
"codigo": "TOP-GERL-E-001",
"titulo": "Levantamento topográfico — folha 2",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-TOP-GERL-E-001.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-06",
"fixo": 1,
"disciplina": "Estrutura",
"codigo": "CON-GERL-E-001",
"titulo": "Contenção da voçoroca e terraplenagem",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-CON-GERL-E-001.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-07",
"fixo": 1,
"disciplina": "Hidrossanitário",
"codigo": "DRE-GERL-E-001",
"titulo": "Drenagem — destino final",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-DRE-GERL-E-001.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-08",
"fixo": 1,
"disciplina": "Hidrossanitário",
"codigo": "HID-IMPL-E-001",
"titulo": "Rede de água — parte A (PIT-01, PIT-02 e casa de bombas)",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-HID-IMPL-E-001.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-09",
"fixo": 1,
"disciplina": "Hidrossanitário",
"codigo": "HID-IMPL-E-002",
"titulo": "Rede de água — parte B (PIT-03, PIT-04 e PIT-05)",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-HID-IMPL-E-002.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-10",
"fixo": 1,
"disciplina": "Hidrossanitário",
"codigo": "RED-IMPL-E-001",
"titulo": "Rede de esgoto — PIT-03, PIT-04, PIT-05 e área da ETE",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-RED-IMPL-E-001.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-11",
"fixo": 1,
"disciplina": "Hidrossanitário",
"codigo": "RED-IMPL-E-002",
"titulo": "Rede de esgoto — PIT-01, PIT-02 e ADM geral",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-RED-IMPL-E-002.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-12",
"fixo": 1,
"disciplina": "Elétrica",
"codigo": "ELE-IMPL-E-001",
"titulo": "Elétrica — implantação",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-ELE-IMPL-E-001.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-13",
"fixo": 1,
"disciplina": "Elétrica",
"codigo": "ELE-MURO-E-001",
"titulo": "Iluminação da muralha",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-ELE-MURO-E-001.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-14",
"fixo": 1,
"disciplina": "Orçamento / memorial",
"codigo": "ORC_SIN_SEM",
"titulo": "Planilha orçamentária sintética (sem desoneração)",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-ORC_SIN_SEM.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-15",
"fixo": 1,
"disciplina": "Orçamento / memorial",
"codigo": "ORC_CFF_SER",
"titulo": "Cronograma físico-financeiro",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-ORC_CFF_SER.pdf",
"obs": "Kit licitante PRSLOT3"
},
{
"id": "itq-prj-16",
"fixo": 1,
"disciplina": "Orçamento / memorial",
"codigo": "ORC_UNI_LIC",
"titulo": "Planilha modelo do licitante (Excel)",
"revisao": "R00",
"data": null,
"arquivo": "site/GOVPE-SPE-ITQ-PRSLOT3-ORC_UNI_LIC.xlsx",
"obs": "Kit licitante PRSLOT3"
}
],
"equipamentos": [
"Escavadeira hidráulica",
"Retroescavadeira",
"Pá carregadeira",
"Motoniveladora",
"Rolo compactador",
"Compactador de placa / sapo",
"Caminhão basculante",
"Caminhão pipa",
"Caminhão munck",
"Perfuratriz (grampos e drenos)",
"Bomba de concreto / projeção",
"Betoneira",
"Gerador"
],
"licitacao": true,
"licitacaoArq": "licitacao-itq.js",
"lv": {
"voc": [
"itq-voc"
],
"dren": [
"itq-dren"
],
"ete": [
"itq-ete",
"itq-adm"
],
"agua": [
"itq-norte",
"itq-sul"
],
"esgoto": [
"itq-norte",
"itq-sul"
],
"ele": [
"itq-norte",
"itq-sul"
],
"pit": [
"itq-norte",
"itq-sul"
],
"geral": null
},
"vloc": {
"itq-voc": "voc",
"itq-dren": "dren",
"itq-ete": "ete",
"itq-adm": "ete",
"itq-norte": "agua",
"itq-sul": "agua"
},
"locn": {
"voc": "Contenção da voçoroca",
"dren": "Drenagem",
"ete": "ETE e edificações de apoio",
"agua": "Rede de água, castelos e casa de bombas",
"esgoto": "Rede de esgoto",
"ele": "Elétrica externa e iluminação da muralha",
"pit": "PITs (bancadas e painéis)",
"geral": "Obra toda"
}
};

// Dados da obra de Itaquitinga (PRSLOT3): plantas geradas dos PDFs do kit licitante, ambientes/frentes de serviço e checklists de infraestrutura.
// Nunca altere o "id" de setor, serviço ou item já usado: as liberações gravadas no banco apontam para eles.
window.OBRA={
"id": "itq",
"titulo": "Obras de infraestrutura, saneamento e contenção — Complexo Prisional de Itaquitinga",
"tituloCurto": "Itaquitinga (PRSLOT3)",
"etiquetas": [
"Infraestrutura e saneamento",
"Contenção da voçoroca",
"ETE · Rede de água · Esgoto",
"SEPE · SEAP"
],
"subtitulo": "Mapa de liberação dos serviços — kit licitante PRSLOT3 (ITQ)",
"coords": [
-7.665,
-35.1
],
"empreiteira": "",
"plantas": [
{
"id": "itq-voc",
"n": "Contenção da voçoroca",
"b": [
0,
0,
1060,
895
],
"img": "itq-voc.webp",
"opaco": true
},
{
"id": "itq-agua-a",
"n": "Rede de água — Parte A (PIT-01, PIT-02 e casa de bombas)",
"b": [
0,
0,
1070,
1270
],
"img": "itq-agua-a.webp"
},
{
"id": "itq-agua-b",
"n": "Rede de água — Parte B (PIT-03, PIT-04 e PIT-05)",
"b": [
0,
0,
1800,
660
],
"img": "itq-agua-b.webp"
},
{
"id": "itq-esg-a",
"n": "Rede de esgoto — PIT-03, PIT-04, PIT-05 e área da ETE",
"b": [
0,
0,
1860,
860
],
"img": "itq-esg-a.webp"
},
{
"id": "itq-esg-b",
"n": "Rede de esgoto — PIT-01, PIT-02 e ADM geral",
"b": [
0,
0,
1200,
965
],
"img": "itq-esg-b.webp"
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
"n": "Área da ETE (muro, bases e bloco ADM)",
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
907.0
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
},
{
"id": "itq-ele",
"n": "Iluminação da muralha (elétrica externa)",
"b": [
0,
0,
2210,
1200
],
"img": "itq-ele.webp"
}
],
"areasMolhadas": "WC|BWC|Lavabo|Vestiário|Cozinha|Copa",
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
"id": "itq-voc-talude-so-estacas-5-10-a-8-10",
"n": "Talude SO — estacas 5+10 a 8+10",
"v": "itq-voc",
"p": "80,225 240,68 430,267 215,395",
"x": 241.2,
"y": 238.8,
"svc": [
"i_terra",
"i_prot",
"i_dreno",
"i_canal"
]
},
{
"id": "itq-voc-talude-so-estacas-3-00-a-5-10-solo-g",
"n": "Talude SO — estacas 3+00 a 5+10 (solo grampeado)",
"v": "itq-voc",
"p": "215,395 430,267 525,435 325,585",
"x": 373.8,
"y": 420.5,
"svc": [
"i_terra",
"i_prot",
"i_dreno",
"i_canal",
"i_grampo"
]
},
{
"id": "itq-voc-talude-ne-estacas-5-10-a-8-10",
"n": "Talude NE — estacas 5+10 a 8+10",
"v": "itq-voc",
"p": "240,68 500,35 600,160 430,267",
"x": 442.5,
"y": 132.5,
"svc": [
"i_terra",
"i_prot",
"i_dreno",
"i_canal"
]
},
{
"id": "itq-voc-talude-ne-estacas-3-00-a-5-10-solo-g",
"n": "Talude NE — estacas 3+00 a 5+10 (solo grampeado)",
"v": "itq-voc",
"p": "430,267 600,160 790,270 680,430 525,435",
"x": 605.0,
"y": 312.4,
"svc": [
"i_terra",
"i_prot",
"i_dreno",
"i_canal",
"i_grampo"
]
},
{
"id": "itq-voc-trecho-0-00-a-3-00-retaludamento-do-",
"n": "Trecho 0+00 a 3+00 — retaludamento do fundo",
"v": "itq-voc",
"p": "525,440 680,435 795,400 795,580 660,625 520,590",
"x": 662.5,
"y": 511.7,
"svc": [
"i_terra",
"i_prot",
"i_dreno",
"i_canal"
]
},
{
"id": "itq-voc-descida-d-agua-em-degraus-eixo",
"n": "Descida d’água em degraus (eixo)",
"v": "itq-voc",
"p": "520.6,444.0 675.0,444.0 675.0,426.0 529.4,426.0 247.1,62.5 232.9,73.5",
"x": 428.5,
"y": 310.7,
"svc": [
"i_canal"
]
},
{
"id": "itq-voc-area-de-aterro-material-da-contencao",
"n": "Área de aterro (material da contenção)",
"v": "itq-voc",
"p": "795,550 875,590 830,835 775,820",
"x": 818.8,
"y": 698.8,
"svc": [
"i_terra"
]
},
{
"id": "itq-agua-a-pit-02",
"n": "PIT-02",
"v": "itq-agua-a",
"p": "22,25 448,25 448,468 22,468",
"x": 235.0,
"y": 246.5,
"svc": [
"i_banc",
"i_painel",
"limpeza"
]
},
{
"id": "itq-agua-a-castelo-d-agua-pit-02",
"n": "Castelo d’água — PIT-02",
"v": "itq-agua-a",
"p": "365,432 432,432 432,480 365,480",
"x": 398.5,
"y": 456.0,
"svc": [
"i_estr",
"i_agua"
]
},
{
"id": "itq-agua-a-pit-01",
"n": "PIT-01",
"v": "itq-agua-a",
"p": "22,585 448,585 448,1025 22,1025",
"x": 235.0,
"y": 805.0,
"svc": [
"i_banc",
"i_painel",
"limpeza"
]
},
{
"id": "itq-agua-a-castelo-d-agua-pit-01",
"n": "Castelo d’água — PIT-01",
"v": "itq-agua-a",
"p": "365,988 442,988 442,1032 365,1032",
"x": 403.5,
"y": 1010.0,
"svc": [
"i_estr",
"i_agua"
]
},
{
"id": "itq-agua-a-adutora-reservatorio-ate-pit-01",
"n": "Adutora — reservatório até PIT-01",
"v": "itq-agua-a",
"p": "693.0,937.0 533.0,937.0 408.3,1002.9 415.7,1017.1 537.0,953.0 677.0,953.0 677.0,1075.0 693.0,1075.0",
"x": 605.4,
"y": 945.0,
"svc": [
"i_agua"
]
},
{
"id": "itq-agua-a-adutora-pit-01-ate-pit-02",
"n": "Adutora — PIT-01 até PIT-02",
"v": "itq-agua-a",
"p": "540.0,452.0 410.0,452.0 410.0,468.0 524.0,468.0 524.0,945.0 540.0,945.0",
"x": 532.0,
"y": 641.5,
"svc": [
"i_agua"
]
},
{
"id": "itq-agua-a-adutora-ramal-para-os-pits-03-04-",
"n": "Adutora — ramal para os PITs 03, 04 e 05",
"v": "itq-agua-a",
"p": "540.0,25.0 524.0,25.0 524.0,460.0 540.0,460.0",
"x": 532.0,
"y": 242.5,
"svc": [
"i_agua"
]
},
{
"id": "itq-agua-a-casa-de-bombas-e-reservatorio",
"n": "Casa de bombas e reservatório",
"v": "itq-agua-a",
"p": "720,1052 826,1052 826,1140 720,1140",
"x": 773.0,
"y": 1096.0,
"svc": [
"i_estr",
"i_vedac",
"piso",
"pint",
"esq",
"i_agua",
"i_ele"
]
},
{
"id": "itq-agua-b-pit-03",
"n": "PIT-03",
"v": "itq-agua-b",
"p": "85,70 530,70 530,468 85,468",
"x": 307.5,
"y": 269.0,
"svc": [
"i_banc",
"i_painel",
"limpeza"
]
},
{
"id": "itq-agua-b-castelo-d-agua-e-caixa-de-registr",
"n": "Castelo d’água e caixa de registro — PIT-03",
"v": "itq-agua-b",
"p": "410,472 540,472 540,518 410,518",
"x": 475.0,
"y": 495.0,
"svc": [
"i_estr",
"i_agua"
]
},
{
"id": "itq-agua-b-pit-04",
"n": "PIT-04",
"v": "itq-agua-b",
"p": "672,70 1118,70 1118,468 672,468",
"x": 895.0,
"y": 269.0,
"svc": [
"i_banc",
"i_painel",
"limpeza"
]
},
{
"id": "itq-agua-b-castelo-d-agua-e-caixa-de-registr-2",
"n": "Castelo d’água e caixa de registro — PIT-04",
"v": "itq-agua-b",
"p": "995,472 1125,472 1125,518 995,518",
"x": 1060.0,
"y": 495.0,
"svc": [
"i_estr",
"i_agua"
]
},
{
"id": "itq-agua-b-pit-05",
"n": "PIT-05",
"v": "itq-agua-b",
"p": "1262,73 1705,73 1705,470 1262,470",
"x": 1483.5,
"y": 271.5,
"svc": [
"i_banc",
"i_painel",
"limpeza"
]
},
{
"id": "itq-agua-b-castelo-d-agua-e-caixa-de-registr-2-3",
"n": "Castelo d’água e caixa de registro — PIT-05",
"v": "itq-agua-b",
"p": "1585,475 1710,475 1710,520 1585,520",
"x": 1647.5,
"y": 497.5,
"svc": [
"i_estr",
"i_agua"
]
},
{
"id": "itq-agua-b-adutora-tronco-sul-pit-05-a-pit-0",
"n": "Adutora — tronco sul (PIT-05 a PIT-03)",
"v": "itq-agua-b",
"p": "1220.6,547.0 518.0,542.1 518.0,515.0 502.0,515.0 502.0,557.9 1209.4,563.0 1227.5,612.7 1242.5,607.3",
"x": 874.3,
"y": 552.6,
"svc": [
"i_agua"
]
},
{
"id": "itq-agua-b-adutora-ramal-pit-04",
"n": "Adutora — ramal PIT-04",
"v": "itq-agua-b",
"p": "1108.0,515.0 1092.0,515.0 1092.0,550.0 1108.0,550.0",
"x": 1100.0,
"y": 532.5,
"svc": [
"i_agua"
]
},
{
"id": "itq-agua-b-adutora-ramal-pit-05",
"n": "Adutora — ramal PIT-05",
"v": "itq-agua-b",
"p": "1326.8,533.0 1690.0,533.0 1690.0,517.0 1323.2,517.0 1226.6,562.8 1233.4,577.2",
"x": 1454.9,
"y": 525.0,
"svc": [
"i_agua"
]
},
{
"id": "itq-esg-a-area-reservada-para-a-ete",
"n": "Área reservada para a ETE",
"v": "itq-esg-a",
"p": "60,95 165,95 165,365 60,365",
"x": 112.5,
"y": 230.0,
"svc": [
"i_ete"
]
},
{
"id": "itq-esg-a-coletor-norte-pv-36-a-pv-41",
"n": "Coletor norte — PV-36 a PV-41",
"v": "itq-esg-a",
"p": "820.0,187.0 820.0,169.0 200.0,169.0 200.0,187.0",
"x": 510.0,
"y": 178.0,
"svc": [
"i_esg"
]
},
{
"id": "itq-esg-a-coletor-norte-pv-41-a-pv-49",
"n": "Coletor norte — PV-41 a PV-49",
"v": "itq-esg-a",
"p": "1750.0,184.0 1750.0,166.0 820.0,169.0 820.0,187.0",
"x": 1285.0,
"y": 176.5,
"svc": [
"i_esg"
]
},
{
"id": "itq-esg-a-coletor-oeste-pit-03-pv-36-a-pv-04",
"n": "Coletor oeste PIT-03 — PV-36 a PV-04",
"v": "itq-esg-a",
"p": "191.0,610.0 209.0,610.0 209.0,178.0 191.0,178.0",
"x": 200.0,
"y": 394.0,
"svc": [
"i_esg"
]
},
{
"id": "itq-esg-a-coletor-sul-pit-03-pv-04-a-pv-08",
"n": "Coletor sul PIT-03 — PV-04 a PV-08",
"v": "itq-esg-a",
"p": "740.0,619.0 740.0,601.0 200.0,601.0 200.0,619.0",
"x": 470.0,
"y": 610.0,
"svc": [
"i_esg"
]
},
{
"id": "itq-esg-a-emissario-pv-08-a-pv-10",
"n": "Emissário — PV-08 a PV-10",
"v": "itq-esg-a",
"p": "831.7,778.7 876.4,927.6 893.6,922.4 848.3,771.3 747.7,605.3 732.3,614.7",
"x": 830.6,
"y": 759.5,
"svc": [
"i_esg"
]
},
{
"id": "itq-esg-b-coletor-pit-02-pv-12-a-pv-16",
"n": "Coletor PIT-02 — PV-12 a PV-16",
"v": "itq-esg-b",
"p": "277.1,178.8 421.9,145.8 550.3,118.6 568.2,195.1 585.8,190.9 563.7,97.4 418.1,128.2 272.9,161.2 125.9,197.3 130.1,214.7",
"x": 384.6,
"y": 145.1,
"svc": [
"i_esg"
]
},
{
"id": "itq-esg-b-coletor-oeste-pit-01-pv-26-a-pv-29",
"n": "Coletor oeste PIT-01 — PV-26 a PV-29",
"v": "itq-esg-b",
"p": "188.2,468.1 216.2,593.9 248.2,747.8 265.8,744.2 233.8,590.1 205.8,463.9 173.7,335.8 156.3,340.2",
"x": 213.7,
"y": 541.4,
"svc": [
"i_esg"
]
},
{
"id": "itq-esg-b-coletor-leste-pit-01-pv-16-a-pv-18",
"n": "Coletor leste PIT-01 — PV-16 a PV-18",
"v": "itq-esg-b",
"p": "604.2,350.1 648.3,532.1 665.7,527.9 621.8,345.9 585.8,191.0 568.2,195.0",
"x": 616.3,
"y": 361.7,
"svc": [
"i_esg"
]
},
{
"id": "itq-esg-b-coletor-sul-pv-29-a-pv-34",
"n": "Coletor sul — PV-29 a PV-34",
"v": "itq-esg-b",
"p": "400.1,723.7 419.9,817.4 563.3,915.7 747.2,868.7 742.8,851.3 566.7,896.3 436.1,806.6 413.9,702.3 255.1,737.2 258.9,754.8",
"x": 468.1,
"y": 839.5,
"svc": [
"i_esg"
]
},
{
"id": "itq-esg-b-coletor-adm-geral-pv-18-a-pv-25",
"n": "Coletor ADM geral — PV-18 a PV-25",
"v": "itq-esg-b",
"p": "745.7,547.1 892.0,510.8 1016.7,483.6 1036.3,550.2 1051.2,624.0 1069.2,697.1 1084.2,761.1 1101.8,756.9 1086.8,692.9 1068.8,620.0 1053.7,545.8 1029.3,462.4 888.0,493.2 744.3,528.9 657.8,521.0 656.2,539.0",
"x": 984.3,
"y": 481.4,
"svc": [
"i_esg"
]
},
{
"id": "itq-dren-drenagem-1-1-trecho-reto",
"n": "Drenagem 1.1 — trecho reto",
"v": "itq-dren",
"p": "50.2,165.0 1015.0,165.0 1015.0,145.0 69.8,145.0 67.0,19.8 47.0,20.2",
"x": 470.0,
"y": 155.0,
"svc": [
"i_dren"
]
},
{
"id": "itq-dren-drenagem-1-1-curva-ate-o-lancamento",
"n": "Drenagem 1.1 — curva até o lançamento",
"v": "itq-dren",
"p": "515.7,189.9 590.8,264.9 610.2,362.0 629.8,358.0 609.2,255.1 524.3,170.1 360.3,165.0 359.7,185.0",
"x": 539.5,
"y": 199.5,
"svc": [
"i_dren"
]
},
{
"id": "itq-dren-drenagem-1-2-trecho-norte",
"n": "Drenagem 1.2 — trecho norte",
"v": "itq-dren",
"p": "1060.0,495.0 1060.0,475.0 285.0,475.0 285.0,495.0",
"x": 672.5,
"y": 485.0,
"svc": [
"i_dren"
]
},
{
"id": "itq-dren-drenagem-1-2-trecho-oeste-ete",
"n": "Drenagem 1.2 — trecho oeste (ETE)",
"v": "itq-dren",
"p": "172.0,440.7 172.0,707.7 265.3,732.7 270.0,875.3 290.0,874.7 284.7,717.3 192.0,692.3 192.0,439.3 182.9,378.5 163.1,381.5",
"x": 182.0,
"y": 662.9,
"svc": [
"i_dren"
]
},
{
"id": "itq-dren-drenagem-1-2-trecho-sul",
"n": "Drenagem 1.2 — trecho sul",
"v": "itq-dren",
"p": "1060.0,885.0 1060.0,865.0 280.0,865.0 280.0,885.0",
"x": 670.0,
"y": 875.0,
"svc": [
"i_dren"
]
},
{
"id": "itq-ete-muro-da-ete-lado-oeste",
"n": "Muro da ETE — lado oeste",
"v": "itq-ete",
"p": "76,38 102,38 102,1062 76,1062",
"x": 89.0,
"y": 550.0,
"svc": [
"i_estr",
"i_vedac",
"pint",
"i_conc"
]
},
{
"id": "itq-ete-muro-da-ete-lado-norte",
"n": "Muro da ETE — lado norte",
"v": "itq-ete",
"p": "76,32 498,32 498,60 76,60",
"x": 287.0,
"y": 46.0,
"svc": [
"i_estr",
"i_vedac",
"pint",
"i_conc"
]
},
{
"id": "itq-ete-muro-da-ete-lado-leste",
"n": "Muro da ETE — lado leste",
"v": "itq-ete",
"p": "478,32 506,32 506,1062 478,1062",
"x": 492.0,
"y": 547.0,
"svc": [
"i_estr",
"i_vedac",
"pint",
"i_conc"
]
},
{
"id": "itq-ete-muro-da-ete-lado-sul-e-portoes",
"n": "Muro da ETE — lado sul e portões",
"v": "itq-ete",
"p": "76,1038 506,1038 506,1072 76,1072",
"x": 291.0,
"y": 1055.0,
"svc": [
"i_estr",
"i_vedac",
"pint",
"esq",
"i_conc"
]
},
{
"id": "itq-ete-area-interna-bases-da-ete-elevatoria",
"n": "Área interna — bases da ETE, elevatória e abrigo do soprador",
"v": "itq-ete",
"p": "106,66 474,66 474,860 106,860",
"x": 290.0,
"y": 463.0,
"svc": [
"i_terra",
"i_estr",
"i_ete",
"i_esg",
"i_ele"
]
},
{
"id": "itq-ete-calcadas-e-passeios",
"n": "Calçadas e passeios",
"v": "itq-ete",
"p": "106,980 474,980 474,1032 106,1032",
"x": 290.0,
"y": 1006.0,
"svc": [
"piso",
"limpeza"
]
},
{
"id": "itq-adm-wc",
"n": "WC",
"v": "itq-adm",
"p": "75,55 163,55 163,153 75,153",
"x": 119.0,
"y": 104.0,
"svc": [
"i_vedac",
"piso",
"revest",
"esq",
"elet",
"loucas",
"pint",
"limpeza"
]
},
{
"id": "itq-adm-vivencia",
"n": "Vivência",
"v": "itq-adm",
"p": "170,55 277,55 277,153 170,153",
"x": 223.5,
"y": 104.0,
"svc": [
"i_vedac",
"piso",
"esq",
"elet",
"pint",
"limpeza"
]
},
{
"id": "itq-adm-sacada",
"n": "Sacada",
"v": "itq-adm",
"p": "285,55 353,55 353,153 285,153",
"x": 319.0,
"y": 104.0,
"svc": [
"i_vedac",
"piso",
"pint",
"limpeza"
]
},
{
"id": "itq-adm-abrigo-dos-cmps",
"n": "Abrigo dos CMPs",
"v": "itq-adm",
"p": "58,163 160,163 160,300 58,300",
"x": 109.0,
"y": 231.5,
"svc": [
"i_vedac",
"piso",
"esq",
"elet",
"pint",
"limpeza"
]
},
{
"id": "itq-adm-abrigo-do-soprador",
"n": "Abrigo do soprador",
"v": "itq-adm",
"p": "167,163 353,163 353,300 167,300",
"x": 260.0,
"y": 231.5,
"svc": [
"i_vedac",
"piso",
"esq",
"elet",
"pint",
"limpeza"
]
},
{
"id": "itq-ele-muralha-a",
"n": "Muralha A",
"v": "itq-ele",
"p": "542,575 1085,575 1085,1100 542,1100",
"x": 813.5,
"y": 837.5,
"svc": [
"i_ele"
]
},
{
"id": "itq-ele-muralha-b",
"n": "Muralha B",
"v": "itq-ele",
"p": "585,15 1065,15 1065,510 585,510",
"x": 825.0,
"y": 262.5,
"svc": [
"i_ele"
]
},
{
"id": "itq-ele-muralha-c-com-subestacao",
"n": "Muralha C (com subestação)",
"v": "itq-ele",
"p": "20,15 530,15 530,540 20,540",
"x": 275.0,
"y": 277.5,
"svc": [
"i_ele"
]
},
{
"id": "itq-ele-muralha-d",
"n": "Muralha D",
"v": "itq-ele",
"p": "30,575 508,575 508,1095 30,1095",
"x": 269.0,
"y": 835.0,
"svc": [
"i_ele"
]
},
{
"id": "itq-ele-muralha-e",
"n": "Muralha E",
"v": "itq-ele",
"p": "1125,20 1660,20 1660,835 1125,835",
"x": 1392.5,
"y": 427.5,
"svc": [
"i_ele"
]
},
{
"id": "itq-ele-muralha-f",
"n": "Muralha F",
"v": "itq-ele",
"p": "1740,28 2175,28 2175,825 1740,825",
"x": 1957.5,
"y": 426.5,
"svc": [
"i_ele"
]
}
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
"itq-adm",
"itq-esg-a"
],
"agua": [
"itq-agua-a",
"itq-agua-b"
],
"esgoto": [
"itq-esg-a",
"itq-esg-b"
],
"ele": [
"itq-ele",
"itq-agua-a",
"itq-ete"
],
"pit": [
"itq-agua-a",
"itq-agua-b"
],
"geral": null
},
"vloc": {
"itq-voc": "voc",
"itq-dren": "dren",
"itq-ete": "ete",
"itq-adm": "ete",
"itq-agua-a": "agua",
"itq-agua-b": "agua",
"itq-esg-a": "esgoto",
"itq-esg-b": "esgoto",
"itq-ele": "ele"
},
"locn": {
"voc": "Contenção da voçoroca",
"dren": "Drenagem",
"ete": "ETE e edificações de apoio",
"agua": "Rede de água e PITs",
"esgoto": "Rede de esgoto",
"ele": "Elétrica externa",
"pit": "PITs (bancadas e painéis)",
"geral": "Obra toda"
}
};

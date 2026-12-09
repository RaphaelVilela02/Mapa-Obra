// Dados da obra: plantas, serviços (na ordem de execução) com seus itens de verificação, e setores.
// Coordenadas em pontos da prancha (1 m = 28,35 pt na escala 1:100). Fundos e contornos gerados do DXF (Folha 04, R03).
// Nunca altere o "id" de setor, serviço ou item já usado: as liberações gravadas apontam para ele.
window.OBRA={
"titulo": "Reforma do Grupamento do Corpo de Bombeiros — Jaboatão dos Guararapes",
"tituloCurto": "GBM Jaboatão",
"etiquetas": [
"Acabamento final",
"Casas 01 · 02 · 03",
"Prancha 04/23 · R01",
"CBMPE · SEPE"
],
"subtitulo": "Mapa de liberação do acabamento final · Plantas baixas Casas 01-02-03 (prancha 04/23, R01)",
"plantas": [
{
"id": "casa01",
"n": "Casa 01 — Térreo",
"b": [
129.9,
103.4,
937.5,
1526.0
],
"img": "casa01-dxf.webp"
},
{
"id": "casa02t",
"n": "Casa 02 — Térreo",
"b": [
1165.9,
92.5,
579.0,
1247.6
],
"img": "casa02t-dxf.webp"
},
{
"id": "casa02p1",
"n": "Casa 02 — Pav. 1",
"b": [
1781.2,
193.6,
611.7,
1031.9
],
"img": "casa02p1-dxf.webp"
},
{
"id": "casa03",
"n": "Casa 03 — Térreo",
"b": [
2379.8,
141.6,
373.1,
1088.9
],
"img": "casa03-dxf.webp"
},
{
"id": "externa",
"n": "Área externa",
"img": "externa-dxf.webp",
"links": [{"n": "Casa 01", "to": "casa01", "p": "3849.6,1627.9 4359.8,1627.9 4359.8,579.1 3849.6,579.1", "c": [4104.7, 1103.5]}, {"n": "Casa 02", "to": "casa02t", "p": "3379.1,1497.5 3577.5,1497.5 3577.5,873.9 3379.1,873.9", "c": [3478.3, 1185.7]}, {"n": "Casa 03", "to": "casa03", "p": "3075.7,811.5 3223.2,811.5 3223.2,448.7 3075.7,448.7", "c": [3149.4, 630.1]}],
"b": [
2900,
100,
2352.8,
1672.4
]
}
],
"areasMolhadas": "WC|BWC|Lavabo|Vestiário|Cozinha|Copa|Lava Pés",
"servicos": [
{
"id": "forro",
"n": "Forro",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Instalações acima do forro concluídas e testadas",
"c": "Elétrica, dados, incêndio, climatização e hidráulica acima do forro testadas e liberadas antes do fechamento.",
"m": "Conferir as FVS e os registros de teste das instalações."
},
{
"id": "p2",
"et": "Pré-requisito",
"n": "Cota do forro marcada",
"c": "Cota conforme projeto (± 1 cm), marcada em todo o perímetro.",
"m": "Nível laser ou mangueira; trena a partir do piso acabado."
},
{
"id": "e1",
"et": "Execução",
"n": "Estrutura de sustentação",
"c": "Tirantes a cada ≤ 1,20 m, perfis alinhados, sem apoio em tubulações ou dutos.",
"m": "Inspeção e trena antes do fechamento; registrar foto."
},
{
"id": "e2",
"et": "Execução",
"n": "Placas fixadas e juntas tratadas",
"c": "Placas firmes, juntas tratadas e lixadas, sem trincas; dente entre placas ≤ 1 mm.",
"m": "Régua de 2 m e luz rasante."
},
{
"id": "e3",
"et": "Execução",
"n": "Recortes para luminárias, difusores e alçapões",
"c": "Nas posições do projeto, bordas limpas, peças centralizadas e alinhadas entre si.",
"m": "Visual e trena conforme projeto de forro e luminotécnico."
},
{
"id": "n1",
"et": "Entrega",
"n": "Planeza e nivelamento",
"c": "Flecha ≤ 3 mm em régua de 2 m; sem ondulações visíveis com luz rasante.",
"m": "Régua de 2 m em duas direções; lanterna rasante."
},
{
"id": "n2",
"et": "Entrega",
"n": "Arremate com as paredes (tabica ou negativo)",
"c": "Encontro contínuo e reto, sem frestas.",
"m": "Inspeção visual em todo o perímetro."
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
],
"w": 1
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
],
"w": 1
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
"id": "clima",
"n": "Climatização (onde houver)",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Infraestrutura pronta",
"c": "Linhas frigoríficas isoladas e testadas (pressão e vácuo); dreno com caimento; ponto elétrico dedicado.",
"m": "Conferir o registro de testes."
},
{
"id": "e1",
"et": "Execução",
"n": "Equipamentos instalados",
"c": "Evaporadora e condensadora firmes e niveladas, com afastamentos do fabricante; condensadora ventilada e acessível.",
"m": "Nível e inspeção visual."
},
{
"id": "n1",
"et": "Entrega",
"n": "Funcionamento",
"c": "Liga, refrigera (≥ 8 °C de diferença entre retorno e insuflamento) e o controle funciona.",
"m": "Ligar por 15 min e medir com termômetro."
},
{
"id": "n2",
"et": "Entrega",
"n": "Dreno",
"c": "Sem gotejamento interno; água escoando no ponto previsto.",
"m": "Observar com o aparelho ligado."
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
"id": "incendio",
"n": "Incêndio, sinalização e CFTV (onde houver)",
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Conforme o projeto aprovado",
"c": "Itens instalados conforme o projeto aprovado no Corpo de Bombeiros.",
"m": "Conferir com o projeto aprovado."
},
{
"id": "e1",
"et": "Execução",
"n": "Extintores",
"c": "Tipo e carga conforme projeto, selo do Inmetro e carga válidos, alça a ≤ 1,60 m do piso, sinalizados.",
"m": "Conferir etiqueta e medir."
},
{
"id": "e2",
"et": "Execução",
"n": "Sinalização de emergência",
"c": "Placas fotoluminescentes de rota de fuga, saída e equipamentos nas posições do projeto.",
"m": "Conferir com o projeto; apagar a luz e verificar a luminescência."
},
{
"id": "e3",
"et": "Execução",
"n": "Detectores e acionadores (onde houver)",
"c": "Instalados e testados com a central de alarme.",
"m": "Teste funcional com a central."
},
{
"id": "n1",
"et": "Entrega",
"n": "Câmeras de CFTV (onde houver)",
"c": "Câmera firme, imagem nítida no gravador e ângulo conforme projeto.",
"m": "Conferir a imagem no gravador."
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
},
{
"id": "ext_piso",
"n": "Pisos externos (intertravado, cobograma, fulget, rampas)",
"ext": 1,
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Base compactada e confinamento",
"c": "Base regularizada e compactada; meio-fio ou contenção lateral pronta antes do assentamento.",
"m": "Inspeção visual e percussão; conferir o meio-fio."
},
{
"id": "p2",
"et": "Pré-requisito",
"n": "Drenagem e caixas no nível",
"c": "Caixas, ralos e grelhas instalados no nível final antes do piso.",
"m": "Linha / nível; conferir com o projeto de drenagem."
},
{
"id": "e1",
"et": "Execução",
"n": "Colchão de areia e assentamento",
"c": "Areia com espessura uniforme (3 a 5 cm); peças vibradas e rejuntadas com areia; cobograma preenchido com terra e grama.",
"m": "Trena e inspeção visual durante a execução."
},
{
"id": "n1",
"et": "Entrega",
"n": "Nivelamento e caimento",
"c": "Sem afundamentos, degraus > 3 mm ou peças soltas; caimento para a drenagem, sem poças.",
"m": "Régua de 2 m; teste com água."
},
{
"id": "n2",
"et": "Entrega",
"n": "Paginação e arremates",
"c": "Fileiras retas; recortes justos junto a caixas, meio-fio e paredes; fulget sem fissuras nem manchas.",
"m": "Linha / inspeção visual."
},
{
"id": "n3",
"et": "Entrega",
"n": "Rampas, podotátil e meio-fio (onde houver)",
"c": "Rampa com inclinação ≤ 8,33% e largura ≥ 1,20 m; podotátil contínuo e colado; meio-fio alinhado e rejuntado (NBR 9050).",
"m": "Nível digital / trena / inspeção visual."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no local confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena / contar no local e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Sem areia solta, resíduo de cimento, tinta ou entulho sobre o piso; juntas limpas.",
"m": "Inspeção visual com luz rasante / passar a mão / régua ou nível."
}
]
},
{
"id": "ext_grama",
"n": "Grama e paisagismo",
"ext": 1,
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Terra vegetal",
"c": "Terra vegetal espalhada, nivelada e sem entulho antes do plantio.",
"m": "Inspeção visual."
},
{
"id": "e1",
"et": "Execução",
"n": "Plantio das placas",
"c": "Placas encostadas, sem frestas, assentadas e irrigadas após o plantio.",
"m": "Inspeção visual."
},
{
"id": "n1",
"et": "Entrega",
"n": "Pega da grama",
"c": "Grama verde e enraizada, sem falhas maiores que 10 × 10 cm.",
"m": "Inspeção visual / puxar placas ao acaso."
},
{
"id": "n2",
"et": "Entrega",
"n": "Árvores (onde houver)",
"c": "Mudas plantadas, tutoradas e com coroamento, conforme o projeto de paisagismo.",
"m": "Inspeção visual / conferir com o projeto."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no local confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena / contar no local e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Sem entulho, sacos ou terra sobre pisos, calçadas e meio-fio.",
"m": "Inspeção visual com luz rasante / passar a mão / régua ou nível."
}
]
},
{
"id": "ext_mastro",
"n": "Mastro das bandeiras",
"ext": 1,
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Base e chumbação",
"c": "Base de concreto curada e chumbadores conforme o projeto.",
"m": "Inspeção visual / trena."
},
{
"id": "n1",
"et": "Entrega",
"n": "Prumo e fixação",
"c": "Mastros a prumo (desvio ≤ 5 mm por metro) e firmes na base.",
"m": "Prumo / teste manual."
},
{
"id": "n2",
"et": "Entrega",
"n": "Funcionamento",
"c": "Roldanas e cordas içando as bandeiras sem travar; presilhas e cunhos instalados.",
"m": "Teste de içamento."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no local confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena / contar no local e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Sem respingos, ferrugem ou etiquetas; base e piso em volta limpos.",
"m": "Inspeção visual com luz rasante / passar a mão / régua ou nível."
}
]
},
{
"id": "ext_portao",
"n": "Portões e acessos",
"ext": 1,
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Vão, colunas e trilho",
"c": "Colunas a prumo e trilho/guia nivelado e chumbado antes da montagem.",
"m": "Prumo / nível."
},
{
"id": "e1",
"et": "Execução",
"n": "Fixação e ferragens",
"c": "Dobradiças, roldanas, batentes e travas completos e bem fixados; soldas com proteção anticorrosiva.",
"m": "Inspeção visual / teste manual."
},
{
"id": "n1",
"et": "Entrega",
"n": "Funcionamento",
"c": "Portões abrem e fecham sem esforço e sem raspar; trancas e cadeados funcionando.",
"m": "Teste de abrir e fechar todos."
},
{
"id": "n2",
"et": "Entrega",
"n": "Pintura",
"c": "Fundo anticorrosivo e esmalte uniformes, sem escorrimentos, bolhas ou ferrugem.",
"m": "Inspeção visual."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no local confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena / contar no local e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Sem respingos, etiquetas ou restos de solda; trilhos limpos.",
"m": "Inspeção visual com luz rasante / passar a mão / régua ou nível."
}
]
},
{
"id": "ext_textura",
"n": "Textura de muros e fachadas",
"ext": 1,
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Base pronta",
"c": "Reboco curado, sem fissuras, umidade ou partes soltas; chapins e rufos instalados.",
"m": "Inspeção visual e passar a mão."
},
{
"id": "e1",
"et": "Execução",
"n": "Selador e fundo",
"c": "Selador aplicado em toda a superfície antes da textura.",
"m": "Inspeção visual."
},
{
"id": "n1",
"et": "Entrega",
"n": "Uniformidade da textura",
"c": "Textura e cor uniformes, sem emendas visíveis entre panos nem falhas.",
"m": "Inspeção visual a 2 m."
},
{
"id": "n2",
"et": "Entrega",
"n": "Encontros e arremates",
"c": "Arremates retos junto a portões, chapins, pisos e esquadrias.",
"m": "Inspeção visual."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no local confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena / contar no local e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Sem respingos em pisos, portões, gradis e vegetação.",
"m": "Inspeção visual com luz rasante / passar a mão / régua ou nível."
}
]
},
{
"id": "ext_ilum",
"n": "Iluminação externa e tomadas",
"ext": 1,
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Infraestrutura enterrada",
"c": "Eletrodutos enterrados e caixas executados e testados antes dos pisos.",
"m": "Conferir a FVS da infraestrutura."
},
{
"id": "e1",
"et": "Execução",
"n": "Postes, refletores e luminárias",
"c": "Postes a prumo e chumbados; refletores direcionados conforme o projeto.",
"m": "Prumo / inspeção visual."
},
{
"id": "n1",
"et": "Entrega",
"n": "Funcionamento",
"c": "Todos os postes, refletores e luminárias acendem; relés fotoelétricos ligam ao escurecer (cobrir o sensor).",
"m": "Teste de funcionamento à noite ou cobrindo o relé."
},
{
"id": "n2",
"et": "Entrega",
"n": "Tomadas, quadros e eletrodutos aparentes",
"c": "Tomadas energizadas; quadros identificados com DR testado; eletrodutos aparentes alinhados e fixados.",
"m": "Testador de tomada; botão de teste do DR; inspeção visual."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no local confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena / contar no local e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Sem fita isolante aparente, etiquetas ou respingos; espelhos e luminárias limpos.",
"m": "Inspeção visual com luz rasante / passar a mão / régua ou nível."
}
]
},
{
"id": "ext_caixas",
"n": "Tampas de caixas no piso",
"ext": 1,
"itens": [
{
"id": "n1",
"et": "Entrega",
"n": "Nivelamento das tampas",
"c": "Tampas niveladas com o piso acabado (desnível ≤ 5 mm).",
"m": "Régua."
},
{
"id": "n2",
"et": "Entrega",
"n": "Tampas e identificação",
"c": "Todas as caixas com tampa inteira, removível e identificada (esgoto, pluvial, elétrica, telefonia).",
"m": "Inspeção visual / teste de remoção."
},
{
"id": "n3",
"et": "Entrega",
"n": "Caixas por dentro",
"c": "Caixas limpas, sem entulho, com tubulação desobstruída.",
"m": "Abrir 100% das caixas."
},
{
"id": "n4",
"et": "Entrega",
"n": "Reservatório e boias (onde houver)",
"c": "Boias cortam a entrada no nível máximo e acionam as bombas corretamente.",
"m": "Teste de funcionamento."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no local confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena / contar no local e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Tampas sem cimento ou terra por cima; arremate do piso em volta limpo.",
"m": "Inspeção visual com luz rasante / passar a mão / régua ou nível."
}
]
},
{
"id": "ext_cobert",
"n": "Cobertura metálica e chapins",
"ext": 1,
"itens": [
{
"id": "p1",
"et": "Pré-requisito",
"n": "Estrutura metálica",
"c": "Estrutura pintada, sem ferrugem, nivelada e fixada antes das telhas.",
"m": "Inspeção visual / nível."
},
{
"id": "e1",
"et": "Execução",
"n": "Fixação das telhas",
"c": "Parafusos com arruela de vedação em todas as ondas previstas; recobrimentos corretos.",
"m": "Inspeção na cobertura."
},
{
"id": "n1",
"et": "Entrega",
"n": "Estanqueidade",
"c": "Sem goteiras após chuva ou teste com mangueira por 15 min.",
"m": "Teste com mangueira."
},
{
"id": "n2",
"et": "Entrega",
"n": "Chapins",
"c": "Chapins alinhados, com pingadeira e juntas rejuntadas, sem trincas.",
"m": "Linha / inspeção visual."
},
{
"id": "qtd",
"et": "Entrega",
"n": "Quantidade executada x orçada",
"c": "Quantidade executada no local confere com o orçamento/medição; diferença só com justificativa registrada.",
"m": "Medir com trena / contar no local e comparar com a planilha orçamentária."
},
{
"id": "acab",
"et": "Entrega",
"n": "Acabamento limpo e alinhado",
"c": "Cobertura e calhas sem entulho, parafusos soltos ou restos de material.",
"m": "Inspeção visual com luz rasante / passar a mão / régua ou nível."
}
]
}
],
"setores": [
{
"id": "casa01-dormitorio-de-pracas-fem-21-38",
"n": "Dormitório de Praças Fem.",
"a": 21.38,
"v": "casa01",
"p": "674,1420 674,1523 511,1523 511,1420",
"x": 592,
"y": 1472
},
{
"id": "casa03-varanda-8-39",
"n": "Varanda",
"a": 8.39,
"v": "casa03",
"p": "2557,432 2606,432 2606,567 2557,567",
"x": 2582,
"y": 500
},
{
"id": "casa02p1-alojamento-st-e-sgt-f-13-05",
"n": "Alojamento ST e Sgt F.",
"a": 13.05,
"v": "casa02p1",
"p": "2229,1055 2229,1139 2092,1139 2092,1055",
"x": 2160,
"y": 1097
},
{
"id": "casa02p1-wc-oficiais-feminino-5-69",
"n": "WC Oficiais Feminino",
"a": 5.69,
"v": "casa02p1",
"p": "2034,1055 2088,1055 2088,1138 2034,1138",
"x": 2061,
"y": 1096
},
{
"id": "casa02p1-wc-pracas-f-4-71",
"n": "WC Praças F.",
"a": 4.71,
"v": "casa02p1",
"p": "2238,990 2238,1048 2165,1048 2165,990",
"x": 2202,
"y": 1019
},
{
"id": "casa02p1-alojamento-das-oficiais-f-9-83",
"n": "Alojamento das Oficiais F.",
"a": 9.83,
"v": "casa02p1",
"p": "2030,1055 2030,1138 1939,1138 1939,1055",
"x": 1984,
"y": 1096
},
{
"id": "casa02p1-dorm-de-oficiais-m-13-97",
"n": "Dorm. de Oficiais M.",
"a": 13.97,
"v": "casa02p1",
"p": "2229,900 2229,983 2092,983 2092,900",
"x": 2160,
"y": 942
},
{
"id": "casa02p1-recepcao-16-11",
"n": "Recepção",
"a": 16.11,
"v": "casa02p1",
"p": "2092,810 2230,810 2230,822 2278,822 2278,866 2230,866 2230,895 2110,895 2110,860 2092,860",
"x": 2185,
"y": 841
},
{
"id": "casa01-bwc-pracas-masculino-21-16",
"n": "BWC Praças Masculino",
"a": 21.16,
"v": "casa01",
"p": "674,1309 674,1416 511,1416 511,1309",
"x": 592,
"y": 1362
},
{
"id": "casa02t-refeitorio-20-78",
"n": "Refeitório",
"a": 20.78,
"v": "casa02t",
"p": "1316,969 1512,969 1512,1055 1316,1055",
"x": 1414,
"y": 1012
},
{
"id": "casa01-vestiario-de-pracas-feminino-17-22",
"n": "Vestiário de Praças Feminino",
"a": 17.22,
"v": "casa01",
"p": "507,1223 507,1445 447,1445 447,1223",
"x": 477,
"y": 1334
},
{
"id": "casa02p1-wc-dos-oficiais-m-4-9",
"n": "WC dos Oficiais M.",
"a": 4.9,
"v": "casa02p1",
"p": "2088,988 2151,988 2151,1047 2088,1047",
"x": 2120,
"y": 1018
},
{
"id": "casa01-vestiario-de-pracas-masculino-24-0",
"n": "Vestiário de Praças Masculino",
"a": 24.0,
"v": "casa01",
"p": "674,1187 674,1305 510,1305 510,1187",
"x": 592,
"y": 1246
},
{
"id": "casa02p1-vestiario-de-st-e-sgt-m-20-06",
"n": "Vestiário de ST e Sgt M.",
"a": 20.06,
"v": "casa02p1",
"p": "2053,717 2229,717 2229,635 2105,635 2105,606 2053,606",
"x": 2141,
"y": 676
},
{
"id": "casa02t-cozinha-12-38",
"n": "Cozinha",
"a": 12.38,
"v": "casa02t",
"p": "1200,969 1316,969 1316,1055 1200,1055",
"x": 1258,
"y": 1012
},
{
"id": "casa03-alojamento-socorristas-aph-16-95",
"n": "Alojamento Socorristas APH",
"a": 16.95,
"v": "casa03",
"p": "2604,569 2604,667 2469,667 2469,569",
"x": 2536,
"y": 618
},
{
"id": "casa01-dormitorio-de-pracas-masculino-28-09",
"n": "Dormitório de Praças Masculino",
"a": 28.09,
"v": "casa01",
"p": "674,1043 674,1181 513,1181 513,1043",
"x": 594,
"y": 1112
},
{
"id": "casa02p1-circulacao-21-67",
"n": "Circulação (21,67 m²)",
"a": 21.67,
"v": "casa02p1",
"p": "2048,718 2106,718 2106,806 2088,806 2088,1050 2048,1050",
"x": 2068,
"y": 928
},
{
"id": "casa01-graduado-de-dia-5-82",
"n": "Graduado de Dia",
"a": 5.82,
"v": "casa01",
"p": "686,951 811,951 811,988 686,988",
"x": 748,
"y": 970
},
{
"id": "casa01-bwc-comando-4-2",
"n": "BWC Comando",
"a": 4.2,
"v": "casa01",
"p": "612,951 612,990 528,990 528,951",
"x": 570,
"y": 970
},
{
"id": "casa01-bwc-subcomando-5-82",
"n": "BWC Subcomando",
"a": 5.82,
"v": "casa01",
"p": "400,916 400,972 320,972 320,916",
"x": 360,
"y": 944
},
{
"id": "casa02t-gremio-17-02",
"n": "Grêmio",
"a": 17.02,
"v": "casa02t",
"p": "1443,819 1443,963 1350,963 1350,819",
"x": 1396,
"y": 891
},
{
"id": "casa02p1-alojamento-de-st-e-sgt-m-15-92",
"n": "Alojamento de ST e Sgt M.",
"a": 15.92,
"v": "casa02p1",
"p": "2229,522 2229,628 2110,628 2110,522",
"x": 2170,
"y": 575
},
{
"id": "casa01-wc-pne-unissex-5-34",
"n": "WC PNE Unissex",
"a": 5.34,
"v": "casa01",
"p": "475,911 475,972 407,972 407,911",
"x": 441,
"y": 942
},
{
"id": "casa01-comando-25-29",
"n": "Comando",
"a": 25.29,
"v": "casa01",
"p": "618,860 811,860 811,948 683,948 683,990 618,990",
"x": 714,
"y": 904
},
{
"id": "casa02t-almoxerifado-9-99",
"n": "Almoxarifado",
"a": 9.99,
"v": "casa02t",
"p": "1443,729 1443,813 1350,813 1350,729",
"x": 1396,
"y": 771
},
{
"id": "casa01-reservado-comando-9-25",
"n": "Reservado Comando",
"a": 9.25,
"v": "casa01",
"p": "612,860 612,946 528,946 528,860",
"x": 570,
"y": 903
},
{
"id": "casa01-lava-pes-4-69",
"n": "Lava Pés",
"a": 4.69,
"v": "casa01",
"p": "266,879 311,879 311,961 266,961",
"x": 288,
"y": 920
},
{
"id": "casa01-reservado-subcomando-7-94",
"n": "Reservado Subcomando",
"a": 7.94,
"v": "casa01",
"p": "400,832 400,909 320,909 320,832",
"x": 360,
"y": 870
},
{
"id": "casa03-copa-5-46",
"n": "Copa",
"a": 5.46,
"v": "casa03",
"p": "2556,486 2556,563 2502,563 2502,486",
"x": 2529,
"y": 524
},
{
"id": "casa01-da-scp-div-op-36-59",
"n": "DA / SCP / Div. Op.",
"a": 36.59,
"v": "casa01",
"p": "694,678 694,854 528,854 528,678",
"x": 611,
"y": 766
},
{
"id": "casa01-subcomando-26-03",
"n": "Subcomando",
"a": 26.03,
"v": "casa01",
"p": "406,825 407,905 475,905 475,728 320,728 320,825",
"x": 398,
"y": 776
},
{
"id": "casa01-espelho-d-agua-88-46",
"n": "Espelho d'Água",
"a": 88.46,
"v": "casa01",
"p": "815,581 1064,581 1064,864 815,864",
"x": 940,
"y": 722
},
{
"id": "casa02p1-wc-pracas-m-4-89",
"n": "WC Praças M.",
"a": 4.89,
"v": "casa02p1",
"p": "2104,522 2104,600 2055,600 2055,522",
"x": 2080,
"y": 561
},
{
"id": "casa01-area-exposicao-38-45",
"n": "Área Exposição",
"a": 38.45,
"v": "casa01",
"p": "811,588 811,854 700,854 700,588",
"x": 756,
"y": 721
},
{
"id": "casa02t-lavabo-1-33",
"n": "Lavabo",
"a": 1.33,
"v": "casa02t",
"p": "1344,639 1344,683 1317,683 1317,639",
"x": 1330,
"y": 661
},
{
"id": "casa03-bwc-2-96",
"n": "BWC",
"a": 2.96,
"v": "casa03",
"p": "2556,438 2556,479 2502,479 2502,438",
"x": 2529,
"y": 458
},
{
"id": "casa01-bicicletario-20-84",
"n": "Bicicletário",
"a": 20.84,
"v": "casa01",
"p": "257,601 312,601 312,876 257,876",
"x": 284,
"y": 738
},
{
"id": "casa01-centro-telefonico-11-06",
"n": "Centro Telefônico",
"a": 11.06,
"v": "casa01",
"p": "694,590 694,672 589,672 589,590",
"x": 642,
"y": 631
},
{
"id": "casa01-wc-f-2-8",
"n": "WC F.",
"a": 2.8,
"v": "casa01",
"p": "584,634 584,673 528,673 528,634",
"x": 556,
"y": 654
},
{
"id": "casa01-sala-de-aula-26-09",
"n": "Sala de Aula",
"a": 26.09,
"v": "casa01",
"p": "475,589 475,722 320,722 320,589",
"x": 398,
"y": 656
},
{
"id": "casa02t-stc-21-1",
"n": "STC",
"a": 21.1,
"v": "casa02t",
"p": "1498,539 1498,633 1322,633 1322,539",
"x": 1410,
"y": 586
},
{
"id": "casa02t-material-operacional-20-97",
"n": "Material Operacional",
"a": 20.97,
"v": "casa02t",
"p": "1503,440 1503,533 1322,533 1322,440",
"x": 1412,
"y": 486
},
{
"id": "casa01-circulacao-60-8",
"n": "Circulação (60,80 m²)",
"a": 60.8,
"v": "casa01",
"p": "798,492 798,584 294,584 294,492",
"x": 546,
"y": 538
},
{
"id": "casa01-wc-m-2-83",
"n": "WC M.",
"a": 2.83,
"v": "casa01",
"p": "584,590 584,629 528,629 528,590",
"x": 556,
"y": 610
},
{
"id": "casa03-alojamento-aph-12-7",
"n": "Alojamento APH",
"a": 12.7,
"v": "casa03",
"p": "2578,334 2578,432 2469,432 2469,334",
"x": 2524,
"y": 383
},
{
"id": "casa02t-manutencao-de-embarcacoes-35-27",
"n": "Manutenção de Embarcações",
"a": 35.27,
"v": "casa02t",
"p": "1310,262 1515,262 1515,400 1310,400",
"x": 1412,
"y": 331
},
{
"id": "casa01-garagem-viaturas-120-26",
"n": "Garagem Viaturas",
"a": 120.26,
"v": "casa01",
"p": "810,200 810,398 330,398 330,200",
"x": 570,
"y": 299
},
{
"id": "casa01-bwc-pracas-feminino-9-04",
"n": "BWC Praças Feminino",
"a": 9.04,
"v": "casa01",
"p": "504,1453 504,1523 403,1523 403,1453",
"x": 454,
"y": 1488
},
{
"id": "casa02t-circulacao-4-94",
"n": "Circulação (4,94 m²)",
"a": 4.94,
"v": "casa02t",
"p": "1446,776 1507,776 1507,841 1446,841",
"x": 1476,
"y": 808
},
{
"id": "externa-jardim-area-de-convivencia-222-44",
"n": "Jardim — área de convivência",
"a": 222.44,
"v": "externa",
"p": "3174,1707 3205,1682 3225,1645 3229,1603 3217,1564 3192,1531 3157,1510 3117,1504 3075,1512 3075,1329 3158,1329 3158,1222 3075,1222 3075,828 3228,828 3228,1016 3339,1016 3339,1402 3257,1402 3257,1707",
"x": 3249,
"y": 1276,
"svc": [
"ext_grama",
"limpeza"
]
},
{
"id": "externa-fulget-lateral-da-casa-03-33-624",
"n": "Fulget — lateral da Casa 03",
"a": 33.62,
"v": "externa",
"p": "3262,809 3229,809 3229,449 3131,449 3131,416 3262,416",
"x": 3246,
"y": 630,
"svc": [
"ext_piso",
"ext_caixas",
"limpeza"
]
},
{
"id": "externa-jardim-fundos-da-casa-03-93-667",
"n": "Jardim — fundos da Casa 03",
"a": 93.67,
"v": "externa",
"p": "3263,958 3262,416 3131,416 3131,402 3075,402 3075,349 3129,291 3328,291 3328,870 3335,870 3335,959",
"x": 3295,
"y": 620,
"svc": [
"ext_grama",
"limpeza"
]
},
{
"id": "externa-fulget-area-de-tem-51-695",
"n": "Fulget — área de TEM",
"a": 51.7,
"v": "externa",
"p": "3259,1707 3259,1504 3375,1504 3375,1517 3443,1517 3443,1499 3457,1499 3457,1707",
"x": 3358,
"y": 1609,
"svc": [
"ext_piso",
"ext_caixas",
"limpeza"
]
},
{
"id": "externa-intertravado-passagem-da-casa-02-12-173",
"n": "Intertravado — passagem da Casa 02",
"a": 12.17,
"v": "externa",
"p": "3617,1590 3573,1590 3573,1555 3457,1555 3457,1499 3579,1499 3580,1528 3615,1528 3617,1522",
"x": 3538,
"y": 1542,
"svc": [
"ext_piso",
"ext_caixas",
"limpeza"
]
},
{
"id": "externa-cobograma-lateral-sul-99-135",
"n": "Cobograma — lateral sul",
"a": 99.14,
"v": "externa",
"p": "4389,1707 3865,1707 3865,1633 3573,1633 3573,1590 3923,1590 3923,1628 3928,1590 3929,1633 4226,1633 4359,1629 4359,1586 4389,1586",
"x": 4127,
"y": 1671,
"svc": [
"ext_piso",
"ext_caixas",
"limpeza"
]
},
{
"id": "externa-estacionamento-em-cobograma-298-721",
"n": "Estacionamento em cobograma",
"a": 298.72,
"v": "externa",
"p": "4359,1586 4360,1149 4801,1150 4801,1291 4804,1150 4872,1150 4872,1291 4908,1291 4909,1150 4909,1444 4906,1585 4838,1585 4838,1444 4835,1585 4767,1585 4764,1444 4764,1585",
"x": 4635,
"y": 1368,
"svc": [
"ext_piso",
"ext_caixas",
"limpeza"
]
},
{
"id": "externa-circulacao-em-intertravado-acesso-de-pedestres-31-425",
"n": "Circulação em intertravado — acesso de pedestres",
"a": 31.43,
"v": "externa",
"p": "4909,1149 4855,1149 4855,680 4909,680",
"x": 4882,
"y": 915,
"svc": [
"ext_piso",
"ext_caixas",
"limpeza"
]
},
{
"id": "externa-cobograma-acesso-de-viaturas-398-107",
"n": "Cobograma — acesso de viaturas",
"a": 398.11,
"v": "externa",
"p": "3786,1057 3786,574 3621,574 3621,1057 3579,1057 3580,702 3565,699 3565,661 3387,661 3387,699 3374,699 3373,792 3335,792 3335,291 3343,291 3345,291 3338,315 3345,344 3360,362 3382,373 3407,375 3431,366 3449,349 3458,326 3458,389 3579,389 3579,291 3740,291 3737,317 3749,345 3772,363 3800,370 3828,364 3850,347 3864,319 3862,291 3867,291 3867,504 3977,506 4363,504 4363,291 4564,291 4564,582 4533,582 4533,520 4324,520 4324,574 3833,573 3834,680 3839,680 3839,690 3786,690",
"x": 3593,
"y": 671,
"svc": [
"ext_piso",
"ext_caixas",
"limpeza"
]
},
{
"id": "externa-jardim-acesso-de-pedestres-17-414",
"n": "Jardim — acesso de pedestres",
"a": 17.41,
"v": "externa",
"p": "4909,587 4838,587 4838,390 4909,390",
"x": 4874,
"y": 489,
"svc": [
"ext_grama",
"limpeza"
]
},
{
"id": "externa-jardim-central-284-286",
"n": "Jardim central",
"a": 284.29,
"v": "externa",
"p": "3621,1057 3621,574 3786,574 3786,1057",
"x": 3704,
"y": 810,
"svc": [
"ext_grama",
"limpeza"
]
},
{
"id": "externa-jardim-frente-sul-78-811",
"n": "Jardim — frente sul",
"a": 78.81,
"v": "externa",
"p": "4389,1707 4389,1586 4909,1586 4909,1707",
"x": 4649,
"y": 1644,
"svc": [
"ext_grama",
"limpeza"
]
},
{
"id": "externa-jardim-frente-229-295",
"n": "Jardim — frente",
"a": 229.29,
"v": "externa",
"p": "4855,1149 4360,1149 4359,965 4529,965 4529,680 4855,680",
"x": 4692,
"y": 823,
"svc": [
"ext_grama",
"limpeza"
]
},
{
"id": "externa-fulget-praca-das-bandeiras-102-246",
"n": "Fulget — praça das bandeiras",
"a": 102.25,
"v": "externa",
"p": "4564,584 4564,291 4838,291 4838,584",
"x": 4701,
"y": 423,
"svc": [
"ext_piso",
"ext_caixas",
"limpeza"
]
},
{
"id": "externa-fulget-passagem-sul-21-971",
"n": "Fulget — passagem sul",
"a": 21.97,
"v": "externa",
"p": "3457,1707 3457,1555 3573,1555 3573,1633 3564,1633 3564,1707",
"x": 3515,
"y": 1626,
"svc": [
"ext_piso",
"ext_caixas",
"limpeza"
]
},
{
"id": "externa-intertravado-acesso-casa-02-2-224",
"n": "Intertravado — acesso Casa 02",
"a": 2.22,
"v": "externa",
"p": "3617,1407 3615,1392 3580,1392 3579,1406 3579,1360 3617,1360",
"x": 3599,
"y": 1377,
"svc": [
"ext_piso",
"ext_caixas",
"limpeza"
]
},
{
"id": "externa-cobograma-passagem-da-casa-02-19-375",
"n": "Cobograma — passagem da Casa 02",
"a": 19.38,
"v": "externa",
"p": "3339,1370 3339,1016 3373,1016 3373,1097 3348,1098 3348,1126 3373,1127 3373,1370",
"x": 3356,
"y": 1248,
"svc": [
"ext_piso",
"ext_caixas",
"limpeza"
]
},
{
"id": "externa-intertravado-acesso-casa-03-9-556",
"n": "Intertravado — acesso Casa 03",
"a": 9.56,
"v": "externa",
"p": "3228,1016 3228,966 3260,967 3263,959 3335,959 3336,989 3373,989 3373,1016",
"x": 3282,
"y": 986,
"svc": [
"ext_piso",
"ext_caixas",
"limpeza"
]
},
{
"id": "externa-bandeiras-mastro-8-96",
"n": "Bandeiras (mastro)",
"a": 8.96,
"v": "externa",
"p": "4909,390 4838,390 4838,291 4909,291",
"x": 4874,
"y": 341,
"svc": [
"ext_mastro",
"ext_piso"
]
},
{
"id": "externa-rampa-existente-31-3",
"n": "Rampa existente",
"a": 31.3,
"v": "externa",
"p": "4909,1149 4855,1149 4855,680 4909,680",
"x": 4882,
"y": 913,
"svc": [
"ext_piso",
"limpeza"
]
},
{
"id": "externa-estacionamento-de-motos",
"n": "Estacionamento de motos",
"a": 0,
"v": "externa",
"x": 4431,
"y": 366,
"svc": [
"ext_piso",
"limpeza"
]
},
{
"id": "externa-portoes-de-acesso-de-viaturas",
"n": "Portões de acesso de viaturas",
"a": 0,
"v": "externa",
"x": 4147,
"y": 236,
"svc": [
"ext_portao"
]
},
{
"id": "externa-portoes-de-pedestres-e-automoveis",
"n": "Portões de pedestres e automóveis",
"a": 0,
"v": "externa",
"x": 4924,
"y": 1035,
"svc": [
"ext_portao"
]
},
{
"id": "externa-muros-e-fachadas-externas-textura-e-chapins",
"n": "Muros e fachadas externas (textura e chapins)",
"a": 0,
"v": "externa",
"x": 3047,
"y": 695,
"svc": [
"ext_textura",
"ext_cobert"
]
},
{
"id": "externa-iluminacao-externa-e-quadros",
"n": "Iluminação externa e quadros",
"a": 0,
"v": "externa",
"x": 4657,
"y": 1007,
"svc": [
"ext_ilum"
]
},
{
"id": "externa-caixas-enterradas-do-patio",
"n": "Caixas enterradas do pátio",
"a": 0,
"v": "externa",
"x": 4657,
"y": 1461,
"svc": [
"ext_caixas"
]
},
{
"id": "externa-casa-de-bombas-e-reservatorio-inferior",
"n": "Casa de bombas e reservatório inferior",
"a": 0,
"v": "externa",
"x": 3178,
"y": 1330,
"svc": [
"ext_caixas",
"ext_ilum"
]
},
{
"id": "externa-garagem-cobertura-metalica",
"n": "Garagem — cobertura metálica",
"a": 0,
"v": "externa",
"x": 4091,
"y": 395,
"svc": [
"ext_cobert"
]
}
],
"orcamento": {
"fonte": "Proposta de preço nº 28 — Revisão Nunes 1 — data-base SINAPI 08/2025 e SICRO3 07/2025 (quantidades conferidas com a planilha de licitação em 09/12/2026)",
"cliente": "CEHAB",
"obraNome": "Reforma e ampliação do Grupamento de Bombeiros Marítimo (GBMAR) — Jaboatão dos Guararapes/PE",
"locais": [
{
"id": "casa01",
"n": "Casa 01",
"views": [
"casa01"
],
"linhas": [
{
"s": 1,
"sn": "Forro de gesso (drywall) e forro mineral",
"n": "Forro drywall",
"q": 246.97,
"u": "m²",
"app": "forro"
},
{
"s": 1,
"sn": "Forro de gesso (drywall) e forro mineral",
"n": "Forro mineral",
"q": 67.86,
"u": "m²",
"app": "forro"
},
{
"s": 2,
"sn": "Divisórias de granito, drywall e vidro",
"n": "Divisória de granito",
"q": 25.67,
"u": "m²",
"app": null
},
{
"s": 2,
"sn": "Divisórias de granito, drywall e vidro",
"n": "Drywall",
"q": 50.79,
"u": "m²",
"app": null
},
{
"s": 3,
"sn": "Revestimento cerâmico de parede e pastilha de fachada",
"n": "Cerâmica de parede",
"q": 176.23,
"u": "m²",
"app": "revest"
},
{
"s": 3,
"sn": "Revestimento cerâmico de parede e pastilha de fachada",
"n": "Pastilha de fachada",
"q": 470.26,
"u": "m²",
"app": null
},
{
"s": 4,
"sn": "Brises metálicos",
"n": "Brise",
"q": 98.67,
"u": "m²",
"app": null
},
{
"s": 5,
"sn": "Pintura",
"n": "Paredes",
"q": 757.86,
"u": "m²",
"app": "pint"
},
{
"s": 5,
"sn": "Pintura",
"n": "Textura",
"q": 185.78,
"u": "m²",
"app": null
},
{
"s": 5,
"sn": "Pintura",
"n": "Tetos",
"q": 333.4,
"u": "m²",
"app": "pint"
},
{
"s": 5,
"sn": "Pintura",
"n": "Esmalte em metal",
"q": 230.93,
"u": "m²",
"app": null
},
{
"s": 5,
"sn": "Pintura",
"n": "Esmalte em madeira",
"q": 62.58,
"u": "m²",
"app": "esq"
},
{
"s": 6,
"sn": "Piso cerâmico, granilite e soleiras",
"n": "Piso cerâmico",
"q": 506.5,
"u": "m²",
"app": "piso"
},
{
"s": 6,
"sn": "Piso cerâmico, granilite e soleiras",
"n": "Granilite",
"q": 62.75,
"u": "m²",
"app": "piso"
},
{
"s": 6,
"sn": "Piso cerâmico, granilite e soleiras",
"n": "Soleiras",
"q": 3.38,
"u": "m²",
"app": "piso"
},
{
"s": 7,
"sn": "Piso externo intertravado",
"n": "Intertravado",
"q": 119.08,
"u": "m²",
"app": null
},
{
"s": 8,
"sn": "Janelas e vidros",
"n": "Janelas",
"q": 33.38,
"u": "m²",
"app": "esq"
},
{
"s": 8,
"sn": "Janelas e vidros",
"n": "Vidros fumê",
"q": 13.35,
"u": "m²",
"app": "esq"
},
{
"s": 9,
"sn": "Portas e fechaduras",
"n": "Portas",
"q": 22.0,
"u": "un",
"app": "esq"
},
{
"s": 9,
"sn": "Portas e fechaduras",
"n": "Fechaduras",
"q": 18.0,
"u": "un",
"app": "esq"
},
{
"s": 9,
"sn": "Portas e fechaduras",
"n": "Portas veneziana",
"q": 8.64,
"u": "m²",
"app": "esq"
},
{
"s": 10,
"sn": "Tomadas, interruptores e luminárias",
"n": "Tomadas",
"q": 83.0,
"u": "un",
"app": "elet"
},
{
"s": 10,
"sn": "Tomadas, interruptores e luminárias",
"n": "Interruptores",
"q": 33.0,
"u": "un",
"app": "elet"
},
{
"s": 10,
"sn": "Tomadas, interruptores e luminárias",
"n": "Saídas de fio",
"q": 12.0,
"u": "un",
"app": "elet"
},
{
"s": 10,
"sn": "Tomadas, interruptores e luminárias",
"n": "Luminárias",
"q": 63.0,
"u": "un",
"app": "elet"
},
{
"s": 11,
"sn": "Eletrodutos e eletrocalhas aparentes",
"n": "Eletroduto aparente",
"q": 68.31,
"u": "m",
"app": "elet"
},
{
"s": 11,
"sn": "Eletrodutos e eletrocalhas aparentes",
"n": "Eletrocalha",
"q": 67.31,
"u": "m",
"app": "elet"
},
{
"s": 12,
"sn": "Quadros elétricos",
"n": "Quadros",
"q": 2.0,
"u": "un",
"app": "elet"
},
{
"s": 13,
"sn": "Pontos de rede e câmeras",
"n": "Pontos de rede",
"q": 12.0,
"u": "un",
"app": "incendio"
},
{
"s": 13,
"sn": "Pontos de rede e câmeras",
"n": "Câmeras",
"q": 13.0,
"u": "un",
"app": "incendio"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Caixas de dreno",
"q": 9.0,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Splits",
"q": 12.0,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Insufladores",
"q": 5.0,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Exaustores",
"q": 4.0,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Caixas de ventilação",
"q": 3.0,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Venezianas",
"q": 1.0,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Grelhas e difusores",
"q": 16,
"u": "un",
"app": "clima"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Vasos",
"q": 9.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Cubas",
"q": 10.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Barras de apoio",
"q": 4.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Bancadas",
"q": 7.11,
"u": "m²",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Dispensers",
"q": 13.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Mictórios",
"q": 4.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Chuveiros",
"q": 9.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Torneiras",
"q": 11.0,
"u": "un",
"app": "loucas"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Placas",
"q": 22.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Blocos de emergência",
"q": 20.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Extintores",
"q": 3.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Sinalizadores",
"q": 2.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Acionadores",
"q": 2.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Abrigos de hidrante",
"q": 2.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Válvulas de hidrante",
"q": 3.0,
"u": "un",
"app": "incendio"
},
{
"s": 18,
"sn": "Tampas de caixas no piso",
"n": "Chaves de boia",
"q": 1.0,
"u": "un",
"app": null
},
{
"s": 18,
"sn": "Tampas de caixas no piso",
"n": "Caixas",
"q": 2.0,
"u": "un",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Cumeeira",
"q": 34.93,
"u": "m",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Telha de fibrocimento",
"q": 480.95,
"u": "m²",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Rufos",
"q": 99.1,
"u": "m",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Telha termoacústica",
"q": 27.3,
"u": "m²",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Chapins",
"q": 165.59,
"u": "m",
"app": null
},
{
"s": 22,
"sn": "Limpeza final e entrega",
"n": "Limpeza",
"q": 610.53,
"u": "m²",
"app": "limpeza"
}
]
},
{
"id": "casa02",
"n": "Casa 02",
"views": [
"casa02t",
"casa02p1"
],
"linhas": [
{
"s": 1,
"sn": "Forro de gesso (drywall) e forro mineral",
"n": "Forro drywall",
"q": 213.18,
"u": "m²",
"app": "forro"
},
{
"s": 2,
"sn": "Divisórias de granito, drywall e vidro",
"n": "Divisória de granito",
"q": 11.32,
"u": "m²",
"app": null
},
{
"s": 3,
"sn": "Revestimento cerâmico de parede e pastilha de fachada",
"n": "Cerâmica de parede",
"q": 172.8,
"u": "m²",
"app": "revest"
},
{
"s": 3,
"sn": "Revestimento cerâmico de parede e pastilha de fachada",
"n": "Pastilha de fachada",
"q": 508.26,
"u": "m²",
"app": null
},
{
"s": 4,
"sn": "Brises metálicos",
"n": "Brise",
"q": 116.58,
"u": "m²",
"app": null
},
{
"s": 5,
"sn": "Pintura",
"n": "Paredes",
"q": 614.02,
"u": "m²",
"app": "pint"
},
{
"s": 5,
"sn": "Pintura",
"n": "Textura",
"q": 22.23,
"u": "m²",
"app": null
},
{
"s": 5,
"sn": "Pintura",
"n": "Tetos",
"q": 219.34,
"u": "m²",
"app": "pint"
},
{
"s": 5,
"sn": "Pintura",
"n": "Esmalte em metal",
"q": 329.26,
"u": "m²",
"app": null
},
{
"s": 5,
"sn": "Pintura",
"n": "Esmalte em madeira",
"q": 50.82,
"u": "m²",
"app": "esq"
},
{
"s": 6,
"sn": "Piso cerâmico, granilite e soleiras",
"n": "Piso cerâmico",
"q": 283.25,
"u": "m²",
"app": "piso"
},
{
"s": 6,
"sn": "Piso cerâmico, granilite e soleiras",
"n": "Granilite",
"q": 31.23,
"u": "m²",
"app": "piso"
},
{
"s": 6,
"sn": "Piso cerâmico, granilite e soleiras",
"n": "Soleiras",
"q": 2.4,
"u": "m²",
"app": "piso"
},
{
"s": 7,
"sn": "Piso externo intertravado",
"n": "Intertravado",
"q": 14.42,
"u": "m²",
"app": null
},
{
"s": 8,
"sn": "Janelas e vidros",
"n": "Janelas",
"q": 46.87,
"u": "m²",
"app": "esq"
},
{
"s": 8,
"sn": "Janelas e vidros",
"n": "Vidros fumê",
"q": 3.77,
"u": "m²",
"app": "esq"
},
{
"s": 9,
"sn": "Portas e fechaduras",
"n": "Portas",
"q": 18.0,
"u": "un",
"app": "esq"
},
{
"s": 9,
"sn": "Portas e fechaduras",
"n": "Fechaduras",
"q": 15.0,
"u": "un",
"app": "esq"
},
{
"s": 9,
"sn": "Portas e fechaduras",
"n": "Portas veneziana",
"q": 6.48,
"u": "m²",
"app": "esq"
},
{
"s": 10,
"sn": "Tomadas, interruptores e luminárias",
"n": "Tomadas",
"q": 80.0,
"u": "un",
"app": "elet"
},
{
"s": 10,
"sn": "Tomadas, interruptores e luminárias",
"n": "Interruptores",
"q": 23.0,
"u": "un",
"app": "elet"
},
{
"s": 10,
"sn": "Tomadas, interruptores e luminárias",
"n": "Saídas de fio",
"q": 8.0,
"u": "un",
"app": "elet"
},
{
"s": 10,
"sn": "Tomadas, interruptores e luminárias",
"n": "Luminárias",
"q": 45.0,
"u": "un",
"app": "elet"
},
{
"s": 11,
"sn": "Eletrodutos e eletrocalhas aparentes",
"n": "Eletroduto aparente",
"q": 64.74,
"u": "m",
"app": "elet"
},
{
"s": 11,
"sn": "Eletrodutos e eletrocalhas aparentes",
"n": "Eletrocalha",
"q": 75.54,
"u": "m",
"app": "elet"
},
{
"s": 12,
"sn": "Quadros elétricos",
"n": "Quadros",
"q": 3.0,
"u": "un",
"app": "elet"
},
{
"s": 13,
"sn": "Pontos de rede e câmeras",
"n": "Pontos de rede",
"q": 9.0,
"u": "un",
"app": "incendio"
},
{
"s": 13,
"sn": "Pontos de rede e câmeras",
"n": "Câmeras",
"q": 4.0,
"u": "un",
"app": "incendio"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Caixas de dreno",
"q": 8.0,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Splits",
"q": 8.0,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Exaustores",
"q": 2.0,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Grelhas e difusores",
"q": 4,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Insufladores",
"q": 9.0,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Caixas de ventilação",
"q": 1.0,
"u": "un",
"app": "clima"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Vasos",
"q": 5.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Cubas",
"q": 6.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Barras de apoio",
"q": 11.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Torneiras",
"q": 8.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Bancadas",
"q": 13.32,
"u": "m²",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Chuveiros",
"q": 4.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Mictórios",
"q": 1.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Lavatórios",
"q": 2.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Tanques",
"q": 2.0,
"u": "un",
"app": "loucas"
},
{
"s": 16,
"sn": "Plataforma de acessibilidade",
"n": "Plataforma",
"q": 1.0,
"u": "un",
"app": null
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Placas",
"q": 19.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Blocos de emergência",
"q": 14.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Extintores",
"q": 5.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Sinalizadores",
"q": 2.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Acionadores",
"q": 2.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Abrigos de hidrante",
"q": 2.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Válvulas de hidrante",
"q": 2.0,
"u": "un",
"app": "incendio"
},
{
"s": 18,
"sn": "Tampas de caixas no piso",
"n": "Chaves de boia",
"q": 1.0,
"u": "un",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Cumeeira",
"q": 19.9,
"u": "m",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Telha de fibrocimento",
"q": 123.3,
"u": "m²",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Rufos",
"q": 36.27,
"u": "m",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Telha termoacústica",
"q": 38.6,
"u": "m²",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Chapins",
"q": 79.29,
"u": "m",
"app": null
},
{
"s": 22,
"sn": "Limpeza final e entrega",
"n": "Limpeza",
"q": 337.29,
"u": "m²",
"app": "limpeza"
}
]
},
{
"id": "casa03",
"n": "Casa 03",
"views": [
"casa03"
],
"linhas": [
{
"s": 2,
"sn": "Divisórias de granito, drywall e vidro",
"n": "Drywall",
"q": 3.77,
"u": "m²",
"app": null
},
{
"s": 2,
"sn": "Divisórias de granito, drywall e vidro",
"n": "Divisória de vidro",
"q": 11.61,
"u": "m²",
"app": null
},
{
"s": 3,
"sn": "Revestimento cerâmico de parede e pastilha de fachada",
"n": "Cerâmica de parede",
"q": 34.9,
"u": "m²",
"app": "revest"
},
{
"s": 3,
"sn": "Revestimento cerâmico de parede e pastilha de fachada",
"n": "Pastilha de fachada",
"q": 97.63,
"u": "m²",
"app": null
},
{
"s": 4,
"sn": "Brises metálicos",
"n": "Brise",
"q": 14.58,
"u": "m²",
"app": null
},
{
"s": 5,
"sn": "Pintura",
"n": "Paredes",
"q": 85.3,
"u": "m²",
"app": "pint"
},
{
"s": 5,
"sn": "Pintura",
"n": "Esmalte em madeira",
"q": 16.8,
"u": "m²",
"app": "esq"
},
{
"s": 6,
"sn": "Piso cerâmico, granilite e soleiras",
"n": "Piso cerâmico",
"q": 56.37,
"u": "m²",
"app": "piso"
},
{
"s": 6,
"sn": "Piso cerâmico, granilite e soleiras",
"n": "Soleiras",
"q": 0.51,
"u": "m²",
"app": "piso"
},
{
"s": 8,
"sn": "Janelas e vidros",
"n": "Janelas",
"q": 8.23,
"u": "m²",
"app": "esq"
},
{
"s": 9,
"sn": "Portas e fechaduras",
"n": "Portas",
"q": 5.0,
"u": "un",
"app": "esq"
},
{
"s": 9,
"sn": "Portas e fechaduras",
"n": "Fechaduras",
"q": 5.0,
"u": "un",
"app": "esq"
},
{
"s": 9,
"sn": "Portas e fechaduras",
"n": "Portas veneziana",
"q": 1.79,
"u": "m²",
"app": "esq"
},
{
"s": 10,
"sn": "Tomadas, interruptores e luminárias",
"n": "Tomadas",
"q": 12.0,
"u": "un",
"app": "elet"
},
{
"s": 10,
"sn": "Tomadas, interruptores e luminárias",
"n": "Luminárias",
"q": 11.0,
"u": "un",
"app": "elet"
},
{
"s": 10,
"sn": "Tomadas, interruptores e luminárias",
"n": "Interruptores",
"q": 8.0,
"u": "un",
"app": "elet"
},
{
"s": 11,
"sn": "Eletrodutos e eletrocalhas aparentes",
"n": "Eletroduto aparente",
"q": 37.33,
"u": "m",
"app": "elet"
},
{
"s": 12,
"sn": "Quadros elétricos",
"n": "Quadros",
"q": 1.0,
"u": "un",
"app": "elet"
},
{
"s": 13,
"sn": "Pontos de rede e câmeras",
"n": "Pontos de rede",
"q": 1.0,
"u": "un",
"app": "incendio"
},
{
"s": 13,
"sn": "Pontos de rede e câmeras",
"n": "Câmeras",
"q": 1.0,
"u": "un",
"app": "incendio"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Caixas de dreno",
"q": 2.0,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Splits",
"q": 2.0,
"u": "un",
"app": "clima"
},
{
"s": 14,
"sn": "Ar-condicionado, exaustão e grelhas",
"n": "Insufladores",
"q": 2.0,
"u": "un",
"app": "clima"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Vasos",
"q": 1.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Cubas",
"q": 3.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Torneiras",
"q": 4.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Bancadas",
"q": 3.23,
"u": "m²",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Chuveiros",
"q": 1.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Dispensers",
"q": 3.0,
"u": "un",
"app": "loucas"
},
{
"s": 15,
"sn": "Louças, metais, bancadas e acessórios",
"n": "Tanques",
"q": 1.0,
"u": "un",
"app": "loucas"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Placas",
"q": 4.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Blocos de emergência",
"q": 1.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Extintores",
"q": 1.0,
"u": "un",
"app": "incendio"
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Demarcação",
"q": 1.0,
"u": "m²",
"app": "incendio"
},
{
"s": 18,
"sn": "Tampas de caixas no piso",
"n": "Chaves de boia",
"q": 1.0,
"u": "un",
"app": null
},
{
"s": 18,
"sn": "Tampas de caixas no piso",
"n": "Caixa d'água",
"q": 1.0,
"u": "un",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Cumeeira",
"q": 9.86,
"u": "m",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Telha de fibrocimento",
"q": 53.69,
"u": "m²",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Rufos",
"q": 15.38,
"u": "m",
"app": null
},
{
"s": 19,
"sn": "Telhado, rufos e chapins",
"n": "Chapins",
"q": 36.1,
"u": "m",
"app": null
},
{
"s": 22,
"sn": "Limpeza final e entrega",
"n": "Limpeza",
"q": 60.46,
"u": "m²",
"app": "limpeza"
}
]
},
{
"id": "areaexterna",
"n": "Área Externa",
"views": [
"externa"
],
"linhas": [
{
"s": 3,
"sn": "Revestimento cerâmico de parede e pastilha de fachada",
"n": "Pastilha de fachada",
"q": 20.1,
"u": "m²",
"app": null
},
{
"s": 4,
"sn": "Brises metálicos",
"n": "Brise",
"q": 14.03,
"u": "m²",
"app": null
},
{
"s": 5,
"sn": "Textura de muros e fachadas",
"n": "Textura",
"q": 1225.56,
"u": "m²",
"app": "ext_textura"
},
{
"s": 6,
"sn": "Piso cerâmico e granilite",
"n": "Piso cerâmico",
"q": 19.07,
"u": "m²",
"app": null
},
{
"s": 6,
"sn": "Piso cerâmico e granilite",
"n": "Granilite",
"q": 251.12,
"u": "m²",
"app": null
},
{
"s": 7,
"sn": "Piso intertravado, pisograma, rampa e meio-fio",
"n": "Podotátil",
"q": 33.5,
"u": "m",
"app": "ext_piso"
},
{
"s": 7,
"sn": "Piso intertravado, pisograma, rampa e meio-fio",
"n": "Rampa",
"q": 59.96,
"u": "m",
"app": "ext_piso"
},
{
"s": 7,
"sn": "Piso intertravado, pisograma, rampa e meio-fio",
"n": "Pisograma",
"q": 829.61,
"u": "m²",
"app": "ext_piso"
},
{
"s": 7,
"sn": "Piso intertravado, pisograma, rampa e meio-fio",
"n": "Intertravado",
"q": 40.98,
"u": "m²",
"app": "ext_piso"
},
{
"s": 7,
"sn": "Piso intertravado, pisograma, rampa e meio-fio",
"n": "Meio-fio",
"q": 199.71,
"u": "m",
"app": "ext_piso"
},
{
"s": 8,
"sn": "Venezianas",
"n": "Venezianas",
"q": 3.28,
"u": "m²",
"app": null
},
{
"s": 9,
"sn": "Portões",
"n": "Portões",
"q": 75.69,
"u": "m²",
"app": "ext_portao"
},
{
"s": 10,
"sn": "Iluminação externa e tomadas",
"n": "Tomadas",
"q": 3.0,
"u": "un",
"app": "ext_ilum"
},
{
"s": 10,
"sn": "Iluminação externa e tomadas",
"n": "Saídas de fio",
"q": 6.0,
"u": "un",
"app": "ext_ilum"
},
{
"s": 10,
"sn": "Iluminação externa e tomadas",
"n": "Luminárias",
"q": 72.0,
"u": "un",
"app": "ext_ilum"
},
{
"s": 10,
"sn": "Iluminação externa e tomadas",
"n": "Refletores",
"q": 10.0,
"u": "un",
"app": "ext_ilum"
},
{
"s": 10,
"sn": "Iluminação externa e tomadas",
"n": "Interruptores",
"q": 3.0,
"u": "un",
"app": "ext_ilum"
},
{
"s": 10,
"sn": "Iluminação externa e tomadas",
"n": "Relés fotoelétricos",
"q": 6.0,
"u": "un",
"app": "ext_ilum"
},
{
"s": 10,
"sn": "Iluminação externa e tomadas",
"n": "Postes",
"q": 22.0,
"u": "un",
"app": "ext_ilum"
},
{
"s": 11,
"sn": "Eletrodutos e eletrocalhas aparentes",
"n": "Eletroduto aparente",
"q": 42.4,
"u": "m",
"app": "ext_ilum"
},
{
"s": 12,
"sn": "Quadros elétricos e quadro de bombas",
"n": "Quadros",
"q": 3.0,
"u": "un",
"app": "ext_ilum"
},
{
"s": 13,
"sn": "Certificação da rede",
"n": "Pontos certificados",
"q": 64.0,
"u": "un",
"app": null
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Placas",
"q": 9.0,
"u": "un",
"app": null
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Blocos de emergência",
"q": 1.0,
"u": "un",
"app": null
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Extintores",
"q": 3.0,
"u": "un",
"app": null
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Sinalizadores",
"q": 1.0,
"u": "un",
"app": null
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Acionadores",
"q": 1.0,
"u": "un",
"app": null
},
{
"s": 17,
"sn": "Sinalização e equipamentos de incêndio",
"n": "Demarcação",
"q": 2.0,
"u": "m²",
"app": null
},
{
"s": 18,
"sn": "Tampas de caixas no piso",
"n": "Caixas",
"q": 83.0,
"u": "un",
"app": "ext_caixas"
},
{
"s": 18,
"sn": "Tampas de caixas no piso",
"n": "Chaves de boia",
"q": 1.0,
"u": "un",
"app": "ext_caixas"
},
{
"s": 19,
"sn": "Cobertura metálica e chapins",
"n": "Telha termoacústica",
"q": 159.08,
"u": "m²",
"app": "ext_cobert"
},
{
"s": 19,
"sn": "Cobertura metálica e chapins",
"n": "Chapins",
"q": 204.4,
"u": "m",
"app": "ext_cobert"
},
{
"s": 20,
"sn": "Grama e paisagismo",
"n": "Grama",
"q": 1700.01,
"u": "m²",
"app": "ext_grama"
},
{
"s": 20,
"sn": "Grama e paisagismo",
"n": "Ipês",
"q": 2.0,
"u": "un",
"app": "ext_grama"
},
{
"s": 21,
"sn": "Mastro da entrada",
"n": "Mastro",
"q": 1.0,
"u": "un",
"app": "ext_mastro"
},
{
"s": 22,
"sn": "Limpeza final e entrega",
"n": "Limpeza",
"q": 289.78,
"u": "m²",
"app": "limpeza"
}
]
}
]
}
};

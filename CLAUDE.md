# Mapa da Obra — contexto para o Claude Code

Site (PWA) de fiscalização de obras públicas da CEHAB (Pernambuco). Usuário: Raphael Vilela, fiscal. Tudo em português (pt-BR).

- No ar: https://raphaelvilela02.github.io/Mapa-Obra/ (GitHub Pages, repositório público RaphaelVilela02/Mapa-Obra)
- Publicação: o usuário envia os arquivos manualmente pelo GitHub (Upload files → Commit). Não há build.
- Banco: Supabase (projeto gvbhzywwtaueuorpoolf). `config.js` tem só a chave pública anon; a segurança vem das regras RLS.

## Arquivos
- `index.html` — HTML + todo o CSS.
- `app.js` — toda a lógica (JS puro, ~2.700 linhas longas, tudo dentro de um bloco `{ ... }`; funções não ficam em `window`).
- `sw.js` — service worker (funciona sem internet). Cache do site versionado (`mo-AAAAMMDDHHMM`); fotos/plantas em `mo-fotos-1`.
- `obras.js` — lista de obras e carga da obra escolhida (`?obra=gbm` ou `?obra=itq`).
- `dados.js`, `dados-itq.js` — ambientes e plantas de cada obra. `catalogo.js` — serviços e itens de checklist (FVS). `didatica.js` — "como fazer". `licitacao*.js` — planilha orçamentária e cronograma da licitação.
- `*.webp` — plantas. `manifest.webmanifest`, `icone-*.png` — instalação como app.

## Ao alterar
- Antes de publicar, trocar a versão em TODAS as referências `?v=AAAAMMDDHHMM` (index.html e sw.js) e o `mo-AAAAMMDDHHMM` do sw.js:
  `V=$(date +%Y%m%d%H%M); sed -i -E "s/\?v=[0-9]{12}/?v=$V/g" index.html sw.js; sed -i "s/mo-[0-9]\{12\}/mo-$V/" sw.js`
- Conferir sintaxe: `node -e "new Function(require('fs').readFileSync('app.js','utf8'))"`.

## Testar localmente sem mexer no banco real
1. Copie a pasta para outro lugar e troque `config.js` por `tests/config-stub.js` (banco falso em memória; grava as operações em `window.__ops`; `?role=empreiteira` ou `?role=chefia` muda o papel).
2. `python3 -m http.server 8777` e abra `http://localhost:8777/index.html?obra=gbm`.
3. O service worker só registra em https; para testá-lo localmente, troque temporariamente a condição `location.protocol==='https:'` no app.js.
Atenção: com o `config.js` real, o site conversa com o banco de produção.

## Estado atual (dez/2026)
- Revisão feita por agentes em `docs/revisao/` (relatórios de código, UX, segurança, pontos positivos e o parecer do juiz com notas).
- Já corrigido depois da revisão:
  - Etapa 1: confirmação ao desmarcar NC com dados, botão Desfazer (status, NC, lote), "não se aplica" com dois toques, texto digitado preservado ao re-desenhar (`keepTyping`), número fixo de NC no app (`ncNum` usa a coluna `numero` quando existir).
  - Etapa 2 (offline): fila não descarta mais envios (sessão expirada fica na fila; recusas do banco vão para "recusados" com tela para tentar de novo/descartar), login mantido offline (papel guardado em localStorage), obras.js sem XHR síncrono quando há cópia guardada, SW sem apagar fotos e sem devolver index.html no lugar de .js, leitura paginada (>1000 linhas).
  - Verificação de 23/12/2026: cada envio da fila guarda a obra (`op.obra`; `opObra` deduz a dos antigos); recusas gravadas em transação única (`kvUpd`), inclusive as por falta de permissão; `applyQ` reaplica a fila na tela ao recarregar; `locDe` acha o local da planilha por serviço (retenção por NC e BM em Itaquitinga) e a retenção usa a extensão `m`; `treinoNao()` bloqueia Equipe e Cadastro da obra no treinamento; `esc()` no histórico e no status do aditivo, e `sigSrc()` nas assinaturas.
- Pendente:
  - Rodar `sql/nc-numero.sql` no Supabase (se ainda não foi).
  - Etapa 3 (segurança, antes de convidar a empreiteira): política de fotos por obra (`fotos_apagar` é global), autor dos comentários garantido por trigger, backup automático do banco.
  - Manutenção: dividir o `app.js` em módulos.
- `sql/supabase-setup.sql` é o esquema inicial e pode estar desatualizado (o banco recebeu colunas e políticas depois: obra_membros com papel fiscal/admin/empreiteira/chefia, aditivos_ctrl, rdo.seguranca, medicoes, auditoria com triggers, schema `private` com is_membro/is_fiscal/papel/pode_foto).

## Regras
- Nunca colocar senhas, service_role ou URLs de banco com senha no código ou no chat.
- Exclusões no banco e no GitHub são feitas pelo usuário.

# BLOCKWORLD Creator e Marketplace

## Criar

Abra Creator. Escolha roupas ou rosto para desenhar em camadas, importar PNG e exportar textura. Para itens 3D, importe GLB, GLTF com recursos incorporados ou OBJ. Selecione um vértice com dois cliques e mova pelos controles X/Y/Z. Ajuste material, escala e rotação. O modelo é exportado como GLB. Animações usam um ciclo de movimento com velocidade configurável.

Salvar rascunho guarda o trabalho neste navegador. Roupas são salvas como textura composta. A prévia permite girar e aproximar o avatar.

## Publicar e revisar

Preencha nome, descrição, categoria, tags, preço e declaração de autoria. A apresentação pode usar a imagem gerada ou PNG próprio. O item fica pendente até a revisão. O sistema verifica formato e tamanho básicos. A análise de conteúdo e direitos autorais depende do revisor.

Pare o servidor antes de usar os comandos abaixo, na pasta blockworld. Se usar outro diretório de dados, defina BLOCKWORLD_DATA para esse diretório.

    node server/review.js list
    node server/review.js inspect ID
    node server/review.js approve ID
    node server/review.js reject ID

Inspect exporta arquivos para review-items. Examine-os antes de aprovar ou rejeitar. Reinicie o servidor depois da decisão.

## Economia e inventário

Cada conta recebe 100 BLOCK COINS iniciais. Compras pagas transferem moedas ao criador com comissão de 20% arredondada para baixo. Itens gratuitos podem ser adquiridos sem custo. Equipe itens em Inventário ou Avatar. O painel Creator mostra vendas e compras. Não existem saques ou pagamentos reais.

## Limites

O banco SQLite guarda os arquivos e dados na instância hospedada. Para acesso compartilhado, configure um volume persistente. A revisão de conteúdo e direitos é humana. A prévia e o encaixe de acessórios usam posições predefinidas. A edição de vértices é básica. Os itens de textura aplicam uma imagem por face do bloco. A hospedagem e a moderação pública precisam ser operadas pelo responsável.
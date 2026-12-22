# BLOCKWORLD

Plataforma modular com Player, Studio 3D e serviços de conta e publicação.

## Executar

Instale Node.js 22.13 ou superior e abra um terminal nesta pasta.

    npm install
    npm run dev

Acesse http://127.0.0.1:5173. O servidor da API roda na porta 4317.

## Aplicativo Windows

    npm run build
    npm run desktop
    npm run package:win

O instalador NSIS é gerado pelo electron-builder. O aplicativo usa seu diretório de dados do usuário para o banco SQLite.

## Studio

Selecione objetos no viewport ou Explorer. Use Move, Scale e Rotate para manipular objetos. As propriedades permitem editar posição, escala, rotação, cor e material. A Toolbox insere primitivas e recursos publicados.

Os scripts de cena usam uma linguagem própria. Cada linha contém um comando e o nome exato do objeto.

    color Part_82 #ff88cc
    move Part_82 0 2 0
    rotate Part_82 0 1 0
    spin Part_82 1

Play executa a cena e permite mover o avatar com WASD e pular com espaço. O teste Server e Client executa a simulação local. Salve uma conta para publicar versões no catálogo compartilhado.

## Dados e implantação

O servidor persiste contas, projetos, jogos, recursos e interações em SQLite. A variável BLOCKWORLD_DATA define o diretório do banco. A instalação local usa o próprio servidor e não sincroniza automaticamente com outros computadores. O servidor atualmente escuta apenas em 127.0.0.1. Para uso público, configure hospedagem, HTTPS, volume persistente e endereço remoto do cliente.

## Escopo atual

Os jogos iniciais são cenas procedurais jogáveis. O sistema de scripts executa comandos de cena, sem Lua. Testes de servidor e cliente são locais. Atualizações automáticas dependem de um serviço de distribuição a configurar. Chat inclui filtragem básica de links e números longos. Uma implantação pública requer moderação, operação e infraestrutura adicionais.
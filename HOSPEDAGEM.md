# Servidor compartilhado

As salas são executadas no servidor Node. Cada sala comporta 12 jogadores. Ao lotar, uma nova sala é criada automaticamente. As contagens incluem conexões ativas. O servidor simula movimento e envia posições aos clientes.

## Local e rede doméstica

Na pasta do projeto, execute npm install e npm run build. No CMD, execute as linhas seguintes no computador servidor.

    set BW_HOST=0.0.0.0
    npm start

Nos outros computadores da mesma rede, abra no navegador http://IP_DO_SERVIDOR:4317. Use ipconfig no servidor para encontrar o IP local. O servidor precisa permanecer ligado.

## Hospedagem pública

Construa a imagem com docker build -t blockworld . e execute com docker run -p 4317:4317 -v blockworld-data:/data blockworld. O provedor deve oferecer uma máquina ou contêiner persistente e um endereço acessível. Uma única instância mantém as salas em memória. O volume guarda contas e projetos.

Para o aplicativo Electron usar um servidor hospedado, defina BW_SERVER com o endereço completo antes de executar npm run desktop. O navegador também pode acessar esse endereço diretamente.

## Limites atuais

Não há servidor público provisionado automaticamente. A contagem mostra jogadores conectados às salas, incluindo convidados. Salas são temporárias. O estado de movimento é calculado pelo servidor, com colisão vertical simplificada. A simulação de scripts de cena permanece no cliente. Para escala horizontal, são necessários serviços compartilhados de salas e persistência de maior capacidade. Antes de lançamento público, implemente moderação e operação adequadas.
# BLOCKWORLD Luau

## Abrir e instalar

Extraia o ZIP. Na pasta blockworld, execute INICIAR-BROWSER.cmd. O Node.js LTS precisa estar instalado. Abra http://127.0.0.1:4317 no Edge ou Chrome e selecione Instalar app quando disponível. O aplicativo instalado usa uma janela própria. O servidor local precisa continuar aberto.

O projeto Electron também está incluído. Para empacotar em .exe, execute npm install, npm run build e npm run package:win. O download do runtime Electron precisa funcionar. Nenhum instalador .exe foi incluído neste pacote.

## Scripts Luau

No Studio, abra Scripts e pressione Play. O runtime luau-web executa a linguagem Luau em WebAssembly. O editor destaca palavras e oferece sugestões com Tab. O console mostra print e erros de compilação ou execução.

    local speed: number = 2
    for i = 1, 3 do
        print("Etapa", i)
    end
    bwColor("Part", "#ff88cc")
    bwMove("Part", 0, 2, 0)
    bwRotate("Part", 0, 1, 0)
    bwSpin("Part", speed)

As funções usam o nome exato ou ID do objeto. Rotação e velocidade angular usam radianos. Objetos com o mesmo nome recebem a mesma alteração. Scripts antigos de comandos continuam aceitos.

## Limites

O runtime oferece a linguagem Luau e as funções BLOCKWORLD listadas. APIs do Roblox como game, workspace, Instance, DataStoreService e serviços de rede ainda não estão implementadas. A análise estática de tipos do luau-analyze não está integrada. Scripts de cena são executados no cliente ao iniciar o jogo. Multiplayer e hospedagem seguem HOSPEDAGEM.md.
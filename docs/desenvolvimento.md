# Guia de desenvolvimento

O cache offline funciona em HTTPS. Ao publicar alterações, atualize a versão do
cache em `sw.js` e mantenha a lista de arquivos em dia. A nova versão assume
quando todas as abas do jogo e o app anterior forem fechados.

## Como publicar no GitHub Pages

1. No repositório, abra **Settings > Pages**.
2. Em **Build and deployment > Source**, escolha **Deploy from a branch**.
3. Em **Branch**, selecione **main** e a pasta **/ (root)**, e clique em **Save**.
4. Aguarde cerca de um minuto. O jogo ficará em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

> O código precisa estar no branch escolhido. Se ele ainda estiver em outro branch, leve-o para o
> `main` primeiro (ou selecione esse outro branch no passo 3).
> Abrir o `index.html` direto do disco (`file://`) não funciona, porque módulos ES exigem um servidor.

## Onde colocar o personagem (`player.glb`)

Salve o modelo exportado do Meshy (formato **GLB**, com animações) em:

```
assets/models/player.glb
```

- O repositório já traz um `player.glb` (gerado no Meshy, com as animações `Idle`, `Walk` e `Death`).
  Para trocar de personagem, basta substituir o arquivo.
- Se o arquivo não existir, o jogo usa um personagem provisório e funciona normalmente.
- O modelo é redimensionado sozinho para caber em uma célula. Para ajustar, edite `src/config.js`:
  - `PLAYER_MODEL_PATH`: caminho do arquivo.
  - `PLAYER_SCALE`: escala extra (1 = tamanho padrão).
  - `PLAYER_ROTATION_OFFSET`: use `Math.PI` se o personagem aparecer de costas.
- As animações são encontradas pelo nome, sem diferenciar maiúsculas: `idle`, `walk`/`run` e `death`/`die`.
  Se o arquivo tiver uma única animação, ela é usada para andar. O que faltar é animado por código.

### Rivais

Os rivais usam modelos próprios em `assets/models/` (caminhos em `ENEMY_MODEL_PATHS`, no
`src/config.js`) e só precisam de uma animação de caminhada:

| Arquivo | Comportamento | Aparece |
| ------- | ------------- | ------- |
| `enemy_flamengo.glb` | básico | desde a fase 1 |
| `enemy_fluminense.glb` | mais rápido | a partir da fase 2 |
| `enemy_botafogo.glb` | persegue o jogador | a partir da fase 3 |

Se um arquivo faltar, aquele rival usa um boneco provisório. A altura dos modelos se ajusta em
`ENEMY_HEIGHT` (rivais) e `PLAYER_HEIGHT` (jogador).


<div align="center">

# Boom Arena

**Bombas, rivais e chefões em uma arena 3D, direto no navegador.**

12 fases, 6 cenários e 6 chefões. Joga no computador ou no celular, até sem internet.

![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?logo=javascript&logoColor=black) ![Three.js](https://img.shields.io/badge/Three.js-0.160-000000?logo=threedotjs&logoColor=white) ![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8?logo=pwa&logoColor=white) ![Build](https://img.shields.io/badge/Build-nenhum-2EA44F)

[**Jogar agora**](https://joaocronemberger10.github.io/boom-arena/) · [Recursos](#recursos) · [Controles](#controles) · [Guia de desenvolvimento](docs/desenvolvimento.md)

</div>

---

![Partida na primeira fase do Boom Arena](docs/screenshots/gameplay.jpg)

<details>
<summary>Ver a tela inicial</summary>

![Tela inicial do Boom Arena](docs/screenshots/capa.jpg)

</details>

## Em movimento

<p align="center"><img src="docs/screenshots/demo.gif" alt="Partida de Boom Arena, da primeira fase ao Dragão de Lava" width="100%" /></p>

## Sobre

Jogo de arena feito com JavaScript puro e Three.js, sem framework nem etapa de build. Basta servir os arquivos.

> **In English:** a 3D bomb-arena browser game with 12 stages, 6 themed worlds and 6 bosses. Plain JavaScript and Three.js, installable and playable offline.

## Recursos

- **12 fases em 6 cenários**, cada um com um perigo próprio.
- **6 chefões** com poderes diferentes, que ficam mais agressivos com metade da vida.
- **Rivais com IA** que soltam bombas, perseguem e fogem das explosões.
- **Som gerado por código:** efeitos e trilha eletrônica feitos com WebAudio.
- **Controles de toque** e layout para celular em pé ou deitado.
- **Instalável:** funciona offline depois do primeiro carregamento.

## Controles

| Ação   | Teclado          | Celular                 |
| ------ | ---------------- | ----------------------- |
| Mover  | Setas ou WASD    | Joystick à esquerda     |
| Bomba  | Espaço           | Botão de bomba à direita |
| Detonar bomba remota | E | Botão DETONAR (aparece quando há bomba remota) |
| Pausar | P ou Esc         | Botão ⏸ no topo         |

## Fases, chefões e itens

Elimine todos os rivais e monstros para abrir a saída, que fica escondida sob um dos blocos.
São **12 fases** e o cenário muda a cada uma, passando por 6 cenários (Gramado, Deserto,
Geleira, Noite Neon, Doceria e Vulcão) duas vezes. A cada fase há mais inimigos, mais rápidos e
com bombas mais fortes. Depois da fase 12 vem o chefão final.

A cada duas fases concluídas vem uma **fase de chefão**, sempre um chefão diferente, num cenário
que combina com ele. O chefão só toma dano das suas bombas, fica invencível por um instante depois
de cada acerto e, com metade da vida, fica furioso (mais rápido e atacando mais). Durante a luta
aparecem itens de tempos em tempos.

| Chefão | Depois da fase | Poderes |
| ------ | -------------- | ------- |
| Rei Gosma | 2 | salto esmagador com chamas em cruz; chama filhotes |
| Robô Laser | 4 | lasers na linha/coluna do jogador (com aviso vermelho); teletransporte |
| Dragão de Lava | 6 | chuva de bolas de fogo em volta do jogador; investida em linha reta |
| Yeti Gigante | 8 | sopro congelante que deixa lento; bolas de neve rolando |
| Mago Sombrio | 10 | escudo mágico (só cai depois de cada magia); bombas mágicas; teletransporte; fantasmas |
| Rei das Bombas | 12 | chefão final: bombas, investida, salto, bolas de fogo e touros |

Derrotar o Rei das Bombas zera o jogo. Os chefões ficam em `src/boss.js`.

Cada cenário tem um perigo próprio:

| Cenário | Perigo |
| ------- | ------ |
| Gramado | poças de lama: quem pisa anda devagar |
| Deserto | espinhos que sobem da areia de tempos em tempos |
| Geleira | poças de gelo: quem entra escorrega sem controle |
| Noite Neon | lasers que piscam (aviso) e depois ligam ao longo de corredores |
| Doceria | balas gigantes que rolam pela arena |
| Vulcão | bolas de fogo que caem do céu, com aviso no chão, e destroem blocos |

Lama e gelo afetam todos. Espinhos, lasers e balas ferem o jogador e eliminam rivais. As bolas de
fogo atingem qualquer um. Na segunda volta (fases 7 a 12) os perigos são mais numerosos.

- **Rivais** soltam bombas perto de blocos, do jogador e dos monstros, e fogem das explosões.
- **Monstros** atacam qualquer um: o contato fere o jogador e elimina rivais.
  - Gosma: anda devagar (desde a fase 1).
  - Fantasma: atravessa blocos (a partir da fase 4).
  - Touro: dispara em linha reta ao ver alguém (a partir da fase 7).
- **Itens** saem de alguns blocos destruídos: +1 bomba, +1 alcance, +velocidade, +1 vida e as
  bombas especiais, que vêm com munição limitada:
  - Remota: só explode quando você manda.
  - Perfurante: a chama atravessa vários blocos em linha.
  - Mega: a chama vai até a parede.

Durante a partida a câmera acompanha o jogador, indicado pela seta azul.
Ajuste a aproximação em `CAMERA_ZOOM` (computador), `CAMERA_ZOOM_MOBILE` (celular deitado),
`CAMERA_ZOOM_PORTRAIT` (celular em pé) e `CAMERA_PLAY_TILT` (inclinação), no `src/config.js`.

O conteúdo de cada fase fica na função `levelSetup()` e as cores dos cenários em `THEMES`,
ambos em `src/config.js`.

## Rodar localmente

```bash
git clone https://github.com/joaocronemberger10/boom-arena.git
cd boom-arena
python3 -m http.server 8000
```

Abra `http://localhost:8000`. Abrir o `index.html` direto do disco não funciona, porque módulos ES exigem um servidor.

## Estrutura

```
index.html        página, HUD, telas e import map do Three.js
style.css         estilos (responsivo, tela cheia)
src/config.js     TODOS os parâmetros do jogo (arena, pavio, velocidades, fases, cenários)
src/game.js       cena, câmera, regras e laço principal
src/map.js        arena: grade, paredes, blocos e porta de saída
src/stadium.js    arquibancadas, refletores e texturas da arena
src/flame.js      shader das explosões
src/player.js     jogador: modelo GLB, animações e movimento
src/bombs.js      bombas, explosões e reação em cadeia
src/enemies.js    rivais (modelos GLB), monstros e IA
src/boss.js       os 6 chefões e seus poderes
src/hazards.js    perigos de cada cenário (lama, espinhos, gelo, lasers, balas, bolas de fogo)
src/model.js      ajuste de tamanho dos modelos GLB
src/powerups.js   power-ups
src/particles.js  partículas das explosões
src/audio.js      efeitos sonoros gerados com WebAudio
src/music.js      música de fundo eletrônica gerada por código, uma por fase (e uma para os chefões)
src/input.js      teclado e controles de toque
src/mover.js      movimento em grade com deslizamento suave
src/ui.js         HUD, telas e avisos
assets/models/    player.glb e os modelos dos inimigos
assets/sounds/    reservado (sons e músicas atuais são gerados por código)
assets/icons/     ícones do app
assets/ui/        arte da tela de entrada
```

## Autor

**João Cronemberger**, engenheiro civil, pós-graduado em IA e Machine Learning e fundador da [StudioUIX](https://studiouix.com).

[Site](https://joaocronemberger.app) · [GitHub](https://github.com/joaocronemberger10) · [Instagram @joao_cronemberger](https://instagram.com/joao_cronemberger) · [Instagram @studiouix_](https://instagram.com/studiouix_) · [contato@studiouix.com](mailto:contato@studiouix.com)

## Licença

© 2026 João Cronemberger. Todos os direitos reservados. O código está público para fins de portfólio; uso, cópia ou redistribuição dependem de autorização.

Three.js (MIT) e as fontes Barlow mantêm suas próprias licenças, incluídas no repositório. Projeto de fã, sem vínculo com os clubes citados.

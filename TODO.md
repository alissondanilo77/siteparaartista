# TODO

- [ ] Atualizar `app/_components/AudioPreview.tsx` para:
  - [ ] Carregar `https://w.soundcloud.com/player/api.js` apenas 1x (loader com cache global)
  - [ ] Inicializar `SC.Widget` apenas quando o script e o iframe estiverem prontos
  - [ ] Usar `READY`/fila de play para evitar cliques antes do widget estar pronto
  - [ ] Garantir estado confiável (sem depender de `isPlaying` stale)
  - [ ] Suportar troca de `src` (recriar widget)
  - [ ] Limpar listeners no unmount
- [ ] Testar manualmente em dev: múltiplos cards, cliques rápidos, play/pause e troca entre cards


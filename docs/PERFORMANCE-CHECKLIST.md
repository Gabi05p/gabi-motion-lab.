# Checklist de performance e qualidade

Antes de aceitar qualquer animação:

- [ ] A página continua utilizável sem animação.
- [ ] `prefers-reduced-motion` é respeitado.
- [ ] Não há scroll hijacking.
- [ ] Animações priorizam `transform` e `opacity`.
- [ ] Evitar animar propriedades que disparam layout continuamente.
- [ ] Listeners, observers e timelines são removidos no unmount.
- [ ] Imagens têm dimensões, formatos e compressão adequados.
- [ ] Vídeos não iniciam downloads pesados sem necessidade.
- [ ] Efeitos 3D têm fallback para dispositivos menos capazes.
- [ ] Testado em viewport móvel estreita.
- [ ] Texto mantém contraste e legibilidade.
- [ ] Interações também funcionam por toque e teclado.

## Critérios de aprovação
Um efeito só entra na biblioteca se tiver propósito visual, implementação sustentável, fallback razoável e comportamento responsivo.
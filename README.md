# Gabi Motion Lab

Biblioteca independente de referências, experimentos e componentes de motion design para experiências web cinematográficas — com foco inicial em sites de turismo.

## Objetivos

- Catalogar referências profissionais e técnicas de animação web.
- Demonstrar efeitos em uma aplicação React real.
- Manter componentes reutilizáveis e documentados.
- Priorizar ferramentas gratuitas, licenças compatíveis e bom desempenho em dispositivos móveis.
- Adaptar cada experiência à identidade do projeto, sem copiar marcas ou layouts proprietários.

## Stack inicial

- React + TypeScript + Vite
- GSAP + ScrollTrigger para timelines e storytelling por scroll
- Motion para interações e transições de interface
- CSS para efeitos leves e responsivos
- Three.js somente em experiências que realmente precisem de 3D/WebGL

## Estrutura planejada

- `src/components/`: componentes reutilizáveis
- `src/demos/`: demonstrações isoladas
- `src/data/`: catálogo de referências e metadados
- `src/styles/`: tokens e estilos globais
- `docs/`: decisões técnicas, checklist de performance e licenças

## Princípios

1. Não adicionar dependências sem necessidade.
2. Respeitar `prefers-reduced-motion`.
3. Evitar scroll hijacking e animações que bloqueiem navegação.
4. Limpar listeners, timelines e recursos WebGL no unmount.
5. Otimizar imagens, vídeos e carregamento.
6. Verificar a licença de cada código ou asset antes de reutilizar.
7. Testar em telas pequenas e dispositivos de menor desempenho.

## Executar localmente

```bash
npm install
npm run dev
```

## Status

Fundação inicial do laboratório. As demonstrações serão adicionadas por categoria e acompanhadas de instruções de adaptação.

## Licenças

O código original deste repositório será disponibilizado sob MIT. Referências externas, marcas, imagens, vídeos e snippets de terceiros mantêm suas próprias licenças e atribuições.

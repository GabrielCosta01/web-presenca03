# Mapa Interativo – UniRV (Bloco 1)

Aplicação simples em React + Vite que exibe um mapa interativo usando Leaflet/React-Leaflet com tiles do OpenStreetMap. O mapa centraliza na localização fixa configurada para a Universidade de Rio Verde (Bloco 1), mostra um marcador visual, oferece zoom/arrastar, é responsivo e inclui tratamento básico de erros de carregamento de tiles.

## Requisitos
- Node.js 18+ e npm

## Instalação e execução
```bash
npm install
npm run dev
```
Abra `http://localhost:5173/` no navegador.

## Estrutura
- `src/components/MapURV.tsx`: componente principal do mapa.
- `src/config/coords.ts`: coordenadas e zoom padrão. Ajuste aqui a posição exata do Bloco 1 se necessário.
- `src/index.css`: inclui os estilos do Leaflet e do app.

## Coordenadas
Por padrão, utilizamos coordenadas aproximadas do município de Rio Verde para centralizar o mapa. Você pode refinar facilmente editando `src/config/coords.ts` com as coordenadas (latitude/longitude) exatas do Bloco 1.

## Tratamento de erros
Erros de carregamento de tiles são detectados e uma mensagem amigável é exibida no topo do mapa (ex.: falha de rede).

## Open-source e gratuito
- Tiles: OpenStreetMap (ODbL) – atribuição obrigatória incluída no cabeçalho do app.
- Bibliotecas: Leaflet e React-Leaflet (licenças permissivas, uso gratuito).

## Boas práticas adotadas
- Componentização, separação de configuração de coordenadas.
- Estilos responsivos e marcador acessível com `title`.
- Código TypeScript com tipagem leve e comentários objetivos onde necessário.

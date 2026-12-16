# Documento do projeto

## Resumo

Landing page conceitual para o ÖUS Imigrante Nômade Essencial. O objetivo é apresentar o modelo, sua relação com o skate e o cotidiano e encaminhar pessoas interessadas à página oficial da ÖUS.

O público inclui skatistas, pessoas interessadas em sneakers e streetwear e visitantes atraídos por design urbano e marcas brasileiras. A direção combina fotografia de produto, tipografia condensada, paleta de asfalto e papel, textos editoriais e movimento ligado à rolagem.

## Estrutura entregue

1. Hero com nome do modelo, fotografia e chamada para a loja oficial.
2. Manifesto editorial.
3. Apresentação do Imigrante.
4. Galeria com quatro fotografias selecionáveis.
5. Detalhes de construção e solado.
6. Seção gráfica inspirada em uma cena de skate.
7. Palmilha Responsiva e uso cotidiano.
8. História e identidade da ÖUS.
9. Ficha técnica resumida.
10. Encerramento com chamada para a loja oficial.

A contagem de 14 itens usada no plano inicial agrupava capítulos e elementos editoriais em unidades separadas. A implementação atual organiza a experiência em dez seções principais.

## Comportamento e acessibilidade

- Menu compacto para telas menores.
- Galeria navegável por botões com rótulos acessíveis.
- Links externos identificados e abertos em nova aba.
- Foco visível para navegação por teclado.
- Respeito à preferência do sistema por movimento reduzido.
- Textos alternativos nas fotografias do produto.

Uma revisão manual de acessibilidade ainda é necessária. O suporte ao movimento reduzido foi implementado, mas ainda não foi validado em leitores de tela ou por auditoria automatizada.

## Arquitetura

- `src/App.tsx` contém as seções, os estados do menu e da galeria e as animações GSAP.
- `src/App.css` contém as composições visuais e regras responsivas.
- `src/index.css` define tipografia base, reset, foco e movimento reduzido.
- `index.html` define a entrada HTML da aplicação.

O projeto é estático, sem API, backend, banco de dados, checkout, CMS ou coleta de dados. O link comercial leva à loja oficial.

## Conteúdo factual e pendências

A página consultada associa o produto ao código `350001_9234` e lista solado de borracha Granular A+, palmilha Responsiva, forro esportivo e contraforte termoconformado. A mesma consulta apresentou descrições divergentes para o cabedal. Esse atributo foi omitido.

As imagens utilizadas são quatro ângulos servidos pela infraestrutura VTEX da Dilly Sports. Elas são arquivos JPG com fundo branco. O efeito de recorte da abertura é uma composição visual com a imagem disponível, não um PNG transparente. A seção de skate usa uma ilustração CSS original e não fotografia documental.

Antes de comercializar ou publicar em nome da marca:

- confirmar autorização de uso das imagens, marca e demais elementos;
- validar a ficha técnica e a descrição do cabedal para o código exato;
- produzir ou aprovar uma fotografia recortada para substituir o JPG na abertura;
- trocar a ilustração CSS por material fotográfico autorizado, se a campanha exigir;
- revisar fontes, informações e disponibilidade do produto;
- revisar a página em navegadores e larguras adicionais e medir acessibilidade e desempenho.

## Histórico de validação

`npm run build` foi executado e passou durante a implementação. A página também foi aberta no navegador, com conferência visual em viewport móvel. A auditoria completa de acessibilidade, a validação em múltiplos navegadores e a medição de Web Vitals não foram realizadas.

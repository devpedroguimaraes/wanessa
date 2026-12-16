# Wanessa Cabral — Furo Humanizado & Body Piercing

Site estático responsivo, em HTML, CSS e JavaScript, com domínio configurado em `CNAME` (wanessacabral.com).

## Publicar a atualização

1. Faça backup dos arquivos publicados.
2. Substitua o conteúdo do repositório/pasta de publicação pelos arquivos deste projeto, mantendo a estrutura (inclusive a pasta `procedimentos/`, `assets/`, `sitemap.xml`, `robots.txt` e `CNAME`).
3. Aguarde a hospedagem publicar a nova versão.
4. Abra https://wanessacabral.com/ e confirme qual é o endereço final após possíveis redirecionamentos. O sitemap desta versão usa o domínio sem www, conforme o CNAME original. Se o endereço final for diferente, ajuste as referências canônicas, metadados, sitemap e robots antes do envio.
5. Abra https://wanessacabral.com/sitemap.xml — deve aparecer XML com 15 endereços.
6. Abra https://wanessacabral.com/robots.txt — deve aparecer texto com a referência ao sitemap.
7. No Google Search Console (propriedade do domínio já verificada por TXT), envie novamente o sitemap em Sitemaps.
8. Use Inspeção de URL para testar a URL publicada da home e de alguns procedimentos, por exemplo https://wanessacabral.com/procedimentos/bebe.html. Solicite indexação se apropriado.

A indexação e as posições nas pesquisas são decididas pelo Google. Não remova o registro DNS TXT de verificação existente. Não é necessário colocar o código TXT no HTML.

## Estrutura

- `index.html`: página inicial, serviços, preços e formulário de contato.
- `procedimentos/*.html`: 14 páginas individuais, com conteúdo disponível mesmo sem JavaScript, URL canônica, título, descrição, metadados sociais e dados estruturados.
- `procedimento.html`: endereço genérico anterior, mantido como lista de procedimentos (noindex, fora do sitemap).
- `assets/style.css` e `assets/procedure.css`: identidade visual e responsividade originais.
- `assets/script.js`: menu, WhatsApp, cartões e compatibilidade com links antigos (#procedimento-...).
- `assets/procedure.js`: conteúdo original do catálogo.
- `scripts/build-seo.cjs`: gera os HTMLs de procedimentos, sitemap e robots.
- `sitemap.xml`: página inicial e 14 procedimentos, sem URLs fragmentadas.
- `robots.txt`: autoriza rastreamento e indica o sitemap.

## Testar localmente

Com Python instalado, execute na pasta do projeto:

```bash
python -m http.server 8000
```

Abra http://localhost:8000/. Não é necessário instalar dependências para servir o site.

## Atualizar o catálogo

Altere o conteúdo em `assets/procedure.js` e mantenha nomes, preços e links correspondentes na tabela do `index.html`. Após alterar, execute:

```bash
node scripts/build-seo.cjs
```

O gerador usa os dados do catálogo e o domínio em CNAME. Se adicionar um novo procedimento, inclua sua chave e seu nome SEO no gerador, o link na tabela e a imagem em assets. Ao alterar o domínio, atualize também metadados e dados estruturados da home. Publique os HTMLs e XML atualizados.

Cidade de atendimento confirmada: Natal/RN. Instagram oficial informado: https://www.instagram.com/wanessafurohumanizado/. Não foram incluídos endereço exato, horários ou avaliações não confirmados.

## Identidade na pesquisa

O arquivo `favicon.png` (192 × 192), a versão `favicon.ico` (múltiplos tamanhos) e o `apple-touch-icon.png` usam a marca da orelha com piercings dourados. Todos os HTMLs apontam para o ícone. A home e as páginas individuais incluem o perfil oficial nos dados estruturados e em um link visível no rodapé. Depois da publicação, confirme https://wanessacabral.com/favicon.png e solicite nova indexação da home. O Google pode levar dias ou semanas para atualizar o ícone e o ranking; não há garantia de primeira posição.

Recomenda-se inserir https://wanessacabral.com/ na bio do Instagram oficial.

## SEO de marca

A página inicial usa o título `Wanessa Cabral | Site Oficial` e descrição que apresenta a profissional, os serviços e Natal/RN. Os metadados Open Graph e Twitter preservam a mesma identidade. As 14 páginas individuais mantêm os respectivos títulos de serviço e SEO local, e todos os arquivos de favicon continuam no projeto.

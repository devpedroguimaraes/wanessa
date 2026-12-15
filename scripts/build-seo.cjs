// Gera páginas estáticas e sitemap a partir do catálogo existente.
// Execute com Node.js: node scripts/build-seo.cjs
const fs = require('node:fs');
const path = require('node:path');
const base = path.resolve(__dirname, '..');
const details = require('../assets/procedure.js');
const domain = 'https://' + fs.readFileSync(path.join(base, 'CNAME'), 'utf8').trim();
const home = fs.readFileSync(path.join(base, 'index.html'), 'utf8');
const outputDir = path.join(base, 'procedimentos');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const write = (file, content) => fs.writeFileSync(path.join(base, file), content, 'utf8');
const brand = 'Wanessa Cabral';
const instagram = 'https://www.instagram.com/wanessafurohumanizado/';
const cityLabel = 'Natal RN';
const areaServed = {"@type": "City", "name": "Natal", "containedInPlace": {"@type": "AdministrativeArea", "name": "Rio Grande do Norte", "containedInPlace": {"@type": "Country", "name": "Brasil"}}};
const faviconLinks = prefix => `<link rel="icon" type="image/png" sizes="192x192" href="${prefix}favicon.png">\n  <link rel="apple-touch-icon" sizes="180x180" href="${prefix}apple-touch-icon.png">`;
const names = {
  helix:'Piercing Hélix', rook:'Piercing Rook', 'anti-helix':'Piercing Anti Hélix',
  daith:'Piercing Daith', tragus:'Piercing Tragus', minions:'Piercing Minions',
  'lobulo-2':'Furo no lóbulo — dois brincos', californiano:'Piercing Californiano',
  escafa:'Piercing Escafa', australiano:'Piercing Australiano', conch:'Piercing Conch',
  nariz:'Furo no nariz', umbigo:'Piercing no umbigo', bebe:'Furo humanizado de bebê'
};
const header = home.match(/<header class="header">[\s\S]*?<\/header>/)[0].replace(/href="#/g, 'href="../#');
const footer = home.match(/<footer>[\s\S]*?<\/footer>/)[0].replace(/href="#/g, 'href="../#');
const stylesheet = home.match(/<link rel="preconnect"[\s\S]*?<link rel="stylesheet" href="assets\/procedure.css">/)[0].replace(/href="assets\//g,'href="../assets/');
const urls = [domain + '/'];
fs.mkdirSync(outputDir, {recursive: true});
for (const [key, d] of Object.entries(details)) {
  const title = names[key] + ' em ' + cityLabel + ' | ' + brand;
  const url = domain + '/procedimentos/' + key + '.html';
  const desc = d.subtitle + ' Valor: ' + d.price + '. Conheça os cuidados e agende com Wanessa Cabral em Natal, RN.';
  const webp = d.image.replace(/\.png$/i, '.webp');
  const image = fs.existsSync(path.join(base, webp)) ? webp : d.image;
  const preview = domain + '/' + d.image;
  const whatsapp = 'https://wa.me/5584988273977?text=' + encodeURIComponent(`Olá, Wanessa! Gostaria de informações sobre ${d.title} (${d.price}).`);
  const schema = {
    '@context':'https://schema.org', '@graph':[
      {'@type':'Person','@id':domain+'/#wanessa',name:brand,jobTitle:'Enfermeira',url:domain+'/',sameAs:[instagram]},
      {'@type':'WebPage','@id':url+'#pagina',url,name:title,description:desc,inLanguage:'pt-BR',
        isPartOf:{'@type':'WebSite','@id':domain+'/#website',url:domain+'/',name:brand},
        mainEntity:{'@id':url+'#servico'}},
      {'@type':'Service','@id':url+'#servico',name:names[key],description:d.description,
        url,provider:{'@id':domain+'/#wanessa'},areaServed,image:domain+'/'+image,
        offers:{'@type':'Offer',price:d.price.replace('R$ ','').replace(',','.'),priceCurrency:'BRL',url}}
    ]
  };
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#f7e8df">
  ${faviconLinks('../')}
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(desc)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${url}">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Wanessa Cabral">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${preview}">
  <meta property="og:image:alt" content="${escape('Cartaz do procedimento ' + d.title)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(title)}">
  <meta name="twitter:description" content="${escape(desc)}">
  <meta name="twitter:image" content="${preview}">
  <script type="application/ld+json">${JSON.stringify(schema, null, 2).replace(/</g,'\\u003c')}</script>
  ${stylesheet}
</head>
<body>
  ${header}
  <main>
    <section class="procedure-page in-page-details">
      <div class="procedure-hero">
        <a class="button outline detail-back" href="../#precos">← Voltar aos valores</a>
        <span class="eyebrow">PROCEDIMENTO • CUIDADO HUMANIZADO</span>
        <h1>${escape(d.title)}</h1>
        <p>${escape(d.subtitle)}</p>
        <div class="procedure-price">${escape(d.price)}</div>
      </div>
      <div class="procedure-slideshow procedure-piercing-only" aria-label="${escape('Imagem do procedimento ' + d.title)}">
        <div class="slide-track"><article class="procedure-slide active procedure-poster">
          <img src="../${image}" alt="${escape('Cartaz ilustrativo do procedimento ' + d.title + ' — Wanessa Cabral Body Piercing')}" loading="eager" fetchpriority="high" decoding="async">
        </article></div>
        <span class="shine-sweep" aria-hidden="true"></span>
      </div>
      <div class="procedure-content">
        <section class="procedure-panel">
          <h2>Sobre o procedimento</h2>
          <p>${escape(d.description)}</p>
          <h2>Como é realizado</h2>
          <ul>${d.steps.map(x => '<li>' + escape(x) + '</li>').join('')}</ul>
          <h2>Cuidados após o procedimento</h2>
          <p>${escape(d.care)}</p>
          <p>Antes de realizar, conversaremos sobre dúvidas, expectativas, anatomia e condições relevantes para avaliar a indicação. Os cuidados serão orientados individualmente.</p>
          <p class="notice">A realização depende de avaliação individual. Se houver dor intensa, piora progressiva, secreção incomum, febre ou outros sinais preocupantes, procure avaliação profissional.</p>
        </section>
        <aside class="procedure-aside"><div class="procedure-panel">
          <span class="card-symbol">♡</span>
          <h3>Seu cuidado em primeiro lugar</h3>
          <p>Atendimento acolhedor em Natal, RN, com orientação e práticas de biossegurança.</p>
          <a class="button dark detail-book" href="${escape(whatsapp)}" target="_blank" rel="noopener noreferrer">Consultar e agendar no WhatsApp ↗</a>
          <a class="button outline detail-back" href="../#precos">Ver outros procedimentos</a>
        </div></aside>
      </div>
    </section>
  </main>
  ${footer}
  <script src="../assets/script.js"></script>
</body>
</html>
`;
  write('procedimentos/' + key + '.html', html);
  urls.push(url);
}
// Mantém o endereço genérico antigo funcional, sem duplicar os resultados de busca.
const legacyHeader = header.replace(/href="\.\.\//g,'href="./');
const legacyFooter = footer.replace(/href="\.\.\//g,'href="./');
write('procedimento.html', `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Procedimentos | Wanessa Cabral</title>
<meta name="robots" content="noindex, follow">
${faviconLinks('./')}
${stylesheet.replace(/href="\.\.\//g,'href="./')}
</head>
<body>
${legacyHeader}
<main class="procedure-page">
<div class="procedure-hero"><h1>Conheça os procedimentos</h1><p>Escolha o procedimento para consultar informações e valores.</p></div>
<div class="price-grid">${Object.entries(details).map(([key,d]) => `<article class="price-card"><h3>${escape(d.title)}</h3><p class="price">${escape(d.price)}</p><a class="button outline details-button" href="procedimentos/${key}.html">Ver detalhes →</a></article>`).join('')}</div>
</main>
${legacyFooter}
<script src="assets/script.js"></script>
</body>
</html>
`);
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+escape(url)+'</loc></url>').join('\n')+'\n</urlset>\n');
write('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: '+domain+'/sitemap.xml\n');
console.log('Geradas ' + (urls.length-1) + ' páginas de procedimentos, sitemap com ' + urls.length + ' URLs e robots.txt.');

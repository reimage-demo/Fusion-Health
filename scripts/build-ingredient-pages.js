const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const ingredients = JSON.parse(fs.readFileSync(path.join(root, 'ingredients.json'), 'utf8'));
const outDir = path.join(root, 'ingredients');
const siteUrl = 'https://fusionhealthjuicebar.com';
const businessName = 'Fusion Health Juice Bar';
const address = '879 New Britain Ave, Hartford, CT 06106';
const phone = '+18604610575';
const displayPhone = '(860) 461-0575';
const seoKeywords = 'fresh juices Hartford CT, smoothies Hartford CT, juice bar Hartford CT, peanut punch Hartford CT, sea moss juice Hartford, Jamaican juice bar Hartford, green juice Hartford CT';

function escapeHtml(value){
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function schema(value){
  return JSON.stringify(value).replaceAll('</', '<\\/');
}

function pageFor(ingredient){
  const benefits = ingredient.benefits.map((benefit)=>`<li>${escapeHtml(benefit)}</li>`).join('');
  const title = `${ingredient.name} Drinks in Hartford CT | Fusion Health Juice Bar`;
  const description = `${ingredient.name} in fresh juices, smoothies, wellness drinks, and Jamaican-inspired blends at Fusion Health Juice Bar in Hartford, CT.`;
  const canonical = `${siteUrl}/ingredients/${ingredient.slug}/`;
  const drinkCards = ingredient.drinks.map((drink)=>`<article class="menuCard"><h3>${escapeHtml(drink)}</h3><p>${escapeHtml(ingredient.name)} is featured in or pairs naturally with ${escapeHtml(drink)}. Visit the Hartford menu to explore fresh juices, smoothies, sea moss drinks, and wellness add-ins.</p><a class="btn light" href="../../menu.html">View Menu</a></article>`).join('');
  const faqItems = [
    {
      q: `How is ${ingredient.name} used in drinks?`,
      a: `${ingredient.name} is popular in fresh juices, smoothies, shakes, or wellness add-ins for flavor, texture, and nutrients that support everyday wellness.`
    },
    {
      q: `Which Fusion Health drinks include ${ingredient.name}?`,
      a: `Menu items such as ${ingredient.drinks.join(', ')} feature ${ingredient.name} or pair naturally with it. Ask the team about current options and add-ins.`
    },
    {
      q: `Is ${ingredient.name} a medical treatment?`,
      a: `No. Fusion Health Juice Bar shares ingredient information for general wellness education only, not medical advice.`
    },
    {
      q: `Where can I find ${ingredient.name} drinks in Hartford, CT?`,
      a: `${businessName} serves fresh juices, smoothies, and wellness drinks at ${address}.`
    }
  ];
  const faqCards = faqItems.map((item)=>`<article class="menuCard"><h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(item.a)}</p></article>`).join('');
  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'Restaurant'],
        '@id': `${siteUrl}/#localbusiness`,
        name: businessName,
        url: siteUrl,
        telephone: phone,
        image: `${siteUrl}/logo.png`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '879 New Britain Ave',
          addressLocality: 'Hartford',
          addressRegion: 'CT',
          postalCode: '06106',
          addressCountry: 'US'
        },
        servesCuisine: ['Fresh juices', 'Smoothies', 'Jamaican-inspired drinks', 'Wellness drinks'],
        sameAs: [
          'https://www.instagram.com/fusionhealthjuices/',
          'https://www.facebook.com/fusionhealthjuicebar/',
          'https://www.tiktok.com/@fusionhealthjuicebar?is_from_webapp=1&sender_device=pc'
        ]
      },
      {
        '@type': 'DefinedTerm',
        name: ingredient.name,
        description: ingredient.description,
        url: canonical,
        inDefinedTermSet: `${siteUrl}/ingredients/`
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item)=>({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a
          }
        }))
      }
    ]
  };

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="keywords" content="${escapeHtml(`${ingredient.name} drinks Hartford CT, ${ingredient.name} juice Hartford, ${seoKeywords}`)}" />
  <meta name="geo.region" content="US-CT" />
  <meta name="geo.placename" content="Hartford" />
  <meta name="geo.position" content="41.7384;-72.7138" />
  <meta name="ICBM" content="41.7384, -72.7138" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${siteUrl}/logo.png" />
  <meta property="og:image:alt" content="${businessName} logo for healthy juices and smoothies in Hartford CT" />
  <meta property="og:site_name" content="${businessName}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${siteUrl}/logo.png" />
  <meta name="twitter:image:alt" content="${businessName} logo for healthy juices and smoothies in Hartford CT" />
  <link rel="stylesheet" href="../../styles.css" />
  <script type="application/ld+json">${schema(pageSchema)}</script>
<link rel="stylesheet" href="../../assets/site-menu.css?v=1418c3af4ad5">
</head>
<body>
  <header class="top">
    <div class="wrap nav">
      <a class="brand" href="../../index.html"><img decoding="async" src="../../logo-small.webp" width="66" height="66" alt="Fusion Health Juice Bar logo for healthy juices smoothies and shakes in Hartford CT"><span>Fusion Health Juice Bar</span></a>
      <nav class="links" aria-label="Main navigation">
        <a href="../../menu.html">Menu</a>
        <a href="../../index.html#peanut-punch">Peanut Punch</a>
        <a href="../../location.html">Location</a>
        <a class="btn primary" href="../../menu.html">Order Now</a>
      </nav>
      <button class="menuBtn" type="button" aria-label="Open navigation" aria-controls="mobileMenu" aria-expanded="false">
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </button>
    </div>
    <nav class="mobileMenu" id="mobileMenu" aria-label="Mobile navigation">
      <a href="../../about.html">About</a>
      <a href="../../menu.html">Menu</a>
      <a href="../../index.html#peanut-punch">Peanut Punch</a>
      <a href="../../location.html">Location</a>
      <a class="btn primary" href="../../menu.html">Order Now</a>
    </nav>
  </header>
  <main>
    <section class="hero wrap">
      <div>
        <h1>${escapeHtml(ingredient.name)} drinks in Hartford, CT.</h1>
        <p class="lead">${escapeHtml(ingredient.description)} Find ${escapeHtml(ingredient.name.toLowerCase())} in fresh juices, smoothies, wellness drinks, and Jamaican-inspired blends at ${businessName}.</p>
        <div class="heroActions">
          <a class="btn primary" href="../../menu.html">Explore the Menu</a>
          <a class="btn light" href="../../index.html#ingredient-spotlight">Ingredient Spotlight</a>
          <a class="btn light" href="../../location.html">Visit Hartford Location</a>
        </div>
      </div>
    </section>
    <section class="section wrap">
      <div class="ingredientPanel loaded">
        <div>
          <span class="eyebrow">Fresh ingredient note</span>
          <h2>${escapeHtml(ingredient.name)} in fresh blends</h2>
          <p>${escapeHtml(ingredient.description)}</p>
          <p class="ingredientStory">Chosen for flavor, body, and the kind of natural lift people come to a neighborhood juice bar for.</p>
          <p class="ingredientDrinks">Ingredients may support everyday routines, but drinks are not medical treatments.</p>
        </div>
        <div>
          <h3>Why customers ask for it</h3>
          <ul>${benefits}</ul>
        </div>
      </div>
    </section>
    <section class="section wrap">
      <div class="sectionHead">
        <h2>Drinks with ${escapeHtml(ingredient.name)}</h2>
        <p>These menu items feature ${escapeHtml(ingredient.name)} or pair naturally with its flavor and wellness profile.</p>
      </div>
      <div class="menuGrid">${drinkCards}</div>
    </section>
    <section class="section wrap">
      <div class="sectionHead">
        <h2>${escapeHtml(ingredient.name)} FAQ</h2>
      </div>
      <div class="menuGrid">${faqCards}</div>
    </section>
    <section class="section wrap">
      <div class="finalCta">
        <h2>Visit Fusion Health Juice Bar in Hartford</h2>
        <p>${address}. Call <a href="tel:${phone}">${displayPhone}</a> or browse fresh juices, smoothies, peanut punch, sea moss drinks, and Jamaican-inspired wellness beverages.</p>
        <a class="btn primary" href="../../menu.html">View Menu</a>
      </div>
    </section>
  </main>
  <footer class="footer">
    <div class="wrap">
      <div class="footerGrid">
        <div class="footerBrand"><img decoding="async" src="../../logo-small.webp" width="66" height="66" loading="lazy" alt="Fusion Health Juice Bar logo for healthy juices smoothies and shakes in Hartford CT"><div><h2>Fusion Health Juice Bar</h2><p>Fresh juices, smoothies, sea moss drinks, Jamaican-inspired wellness beverages, and Connecticut's best Peanut Punch.</p></div></div>
        <div><h3>Explore</h3><a class="footerLink" href="../../index.html">Home</a><a class="footerLink" href="../../about.html">About</a><a class="footerLink" href="../../menu.html">Menu</a><a class="footerLink" href="../../location.html">Location</a></div>
        <div><h3>Visit</h3><p>879 New Britain Ave<br>Hartford, CT 06106</p><p style="margin-top:8px"><a href="tel:${phone}">${displayPhone}</a></p><a class="footerLink" href="${siteUrl}">Website</a></div>
        <div><h3>Service Areas</h3><p>Hartford, West Hartford, New Britain, Wethersfield, East Hartford, Bloomfield, Windsor, Manchester, and nearby Connecticut communities.</p></div>
      </div>
      <nav class="footerLegal" aria-label="Legal and accessibility">
        <a href="../../legal.html">Legal</a>
        <a href="../../privacy.html">Privacy Policy</a>
        <a href="../../terms.html">Terms of Use</a>
        <a href="../../accessibility.html">Accessibility</a>
      </nav>
      <div class="footerCredit">Powered by <a href="https://reimagebs.com/" target="_blank" rel="noopener">REIMAGE BUSINESS SOLUTIONS</a></div>
      <div class="footerBottom"><span>&copy; 2026 Fusion Health Juice Bar. All rights reserved.</span><span>879 New Britain Ave, Hartford, CT 06106</span></div>
    </div>
  </footer>
<script type="module" src="../../assets/site-menu.js?v=95f43b5a192a"></script>
</body>
</html>
`;
}

fs.mkdirSync(outDir, {recursive: true});
for(const ingredient of ingredients){
  const dir = path.join(outDir, ingredient.slug);
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(path.join(dir, 'index.html'), pageFor(ingredient));
}

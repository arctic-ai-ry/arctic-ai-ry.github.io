# arctic-ai-ry.github.io

[Arctic AI Association ry](https://arcai.fi) – yhdistyksen verkkosivut ([arcai.fi](https://arcai.fi), julkaisu GitHub Pagesissa).

Staattinen Astro-sivusto suomeksi (juuri `/`) ja englanniksi (`/en/`): mitä teemme, tapahtumat, allianssi, kumppanit, jäsenyys, vapaaehtoiset, tietoa meistä, yhteystiedot, mediapaketti, blogi, säännöt, tietosuoja ja sivukartta. Hakukoneille ja kielimalleille ovat `robots.txt`, `/llms.txt`, Schema.org-tiedot ja sivukartta.

## Teknologia

| | |
|---|---|
| **Kehys** | [Astro](https://astro.build/) 7 |
| **Tyylit** | [Tailwind CSS](https://tailwindcss.com/) v4 (`@tailwindcss/vite`) |
| **Node** | ≥ 22.23.4 (`package.json` → `engines`; CI käyttää Node 24) |
| **Julkaisu** | GitHub Actions → GitHub Pages (`withastro/action@v3`) |

## Astro-integraatiot

Konfiguroitu `astro.config.mjs` → `integrations`:

| Paketti | Käyttö |
|---|---|
| [`@astrojs/mdx`](https://docs.astro.build/en/guides/integrations-guide/mdx/) | MDX-sivut ja -sisältö |
| [`astro-icon`](https://www.astroicon.dev/) | Iconify-kuvakkeet komponenteissa |
| [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/) | `sitemap-index.xml` buildin yhteydessä. Kieliparit tulevat `src/i18n/site/routes.ts`-taulusta (`src/lib/sitemap.ts`), koska suomen ja englannin osoitteet eroavat. |

## Muut Astro-/sisältöpaketit

| Paketti | Käyttö |
|---|---|
| [`@astrojs/markdown-satteri`](https://www.npmjs.com/package/@astrojs/markdown-satteri) | Markdown-renderöinti (Sätteri); Astro 7 -ketju, ei erillistä `integrations`-riviä |

## Tyylit ja ikonit

| Paketti | Käyttö |
|---|---|
| [`@tailwindcss/typography`](https://github.com/tailwindlabs/tailwindcss-typography) | `prose`-luokat Markdown/MDX-tekstille (`global.css`) |
| [`@iconify-json/lucide`](https://icon-sets.iconify.design/lucide/) | Lucide-ikonijoukko `astro-icon`-integraatiolle |
| [`@iconify-json/simple-icons`](https://icon-sets.iconify.design/simple-icons/) | Kanavalogot (`src/components/site/icons.ts`) |

## Projektirakenne

```
src/
  components/     site/ (sivujen osat: PageView, Sections, Hero, BlogList, BlogArticle ja muut),
                  Button (brändin painike), AuroraBackground (revontulitausta),
                  PublishFlow (blogikirjoituksen kaavio)
  layouts/        Site.astro (ylävalikko ja alatunniste)
  i18n/           site/ (sivujen tekstit ja osoitteet, fi ja en samassa tiedostossa),
                  ui.ts (yhteiset lyhyet tekstit ja lomakkeiden osoitteet), rules.ts (säännöt)
  lib/            site.ts (kieli ja osoitteet), urls.ts (kanoniset osoitteet),
                  sitemap.ts (hreflang-parit), jsonld.ts (Schema.org), blog.ts, mediaKit.ts
  content/        blogi/ (sama slug tiedostoissa fi/ ja en/)
  media-kit/      mediapaketin tiedostot design systemistä (scripts/sync-media-kit.mjs)
  pages/          suomen sivut juuressa (index.astro ja muut), en/*.astro,
                  llms.txt.ts (kielimalleille tarkoitettu /llms.txt)
  styles/         site.css, global.css, arcai/ (design systemin tokens.css ja buttons.css muuttamattomina)
public/
  robots.txt      sallii hakukone- ja tekoälyhakubotit ja viittaa sivukarttaan
  brand/          logot ja rastit SVG-tiedostoina (design systemistä)
  favicon.svg     logo (tunnus ja sanamerkki) neliönä
  logo.png, mark.png   vanhat rasterilogot, eivät enää käytössä sivuilla
.github/workflows/deploy.yml
```

## Hakukoneet ja kielimallit

Sisältö on staattista HTML:ää. Jokaisella sivulla on canonical-osoite (kauttaviiva lopussa), `hreflang` (`fi`, `en`, `x-default` = suomi) ja Organization-tiedot. Tapahtumasivuilla on Event-tiedot ja blogikirjoituksissa BlogPosting. `/llms.txt` tiivistää yhdistyksen, tapahtumat ja sivut.

Kun tapahtuman aika, paikka tai hinta muuttuu, päivitä sama tieto kolmeen paikkaan: `src/i18n/site/events.ts`, `src/lib/jsonld.ts` ja `src/pages/llms.txt.ts` (kohta Upcoming events). JSON-LD saa kuvata vain sen sivun näkyvän sisällön. Puheohjelma merkitään vain tapahtuman omalle sivulle. Vahvistettu tapahtuma saa tilan `EventScheduled`. Luonnos, kuten Arctic AI Week 2028, ei saa keksittyä päivämäärää.

Uusi sivu tarvitsee osoiteparin `routes.ts`-tiedostoon, sivun molemmilla kielillä ja rivin `llms.txt.ts`-tiedoston `pages`-listaan. Sivukartta ei sisällä 404-sivua eikä `/llms.txt`-osoitetta. Älä estä `robots.txt`-tiedostossa Googlebotia, Bingbotia, OAI-SearchBotia, ChatGPT-Useria, PerplexityBotia, ClaudeBotia, Claude-SearchBotia tai Claude-Useria.

## Ilme

Ulkoasu noudattaa Arctic AI design systemiä (v1.1, [arcai-ai-design-system](https://github.com/arctic-ai-ry/arcai-ai-design-system)):
viisi väriä, Archivo 900 / 125 % sivuotsikoissa, Familjen Grotesk muussa tekstissä, terävät kulmat.

- Logot ja graafiset elementit ovat design systemin tiedostoja kansiossa `public/brand/`. Niitä ei piirretä uudelleen.
- Tunnusta ei näytetä ilman sanamerkkiä: ylävalikossa, alatunnisteessa ja faviconissa on koko logo.
- Painike on design systemin `buttons.css` sellaisenaan (`src/components/Button.astro`).
- Sivulla on enintään yksi tumma rastinauha ja yksi vihreä toimintanauha.
- Verkossa vihreä nauha on linkki. Tämä poikkeaa painotuotteista, joissa nauha vain osoittaa osoitteeseen.
- Alatunnisteessa on fasettikulma, vaikka sivulla on myös revontulitausta. Design system erottaa nämä toisistaan; tässä ne ovat sivun eri päissä.
- Fontit tulevat npm-paketeista (`@fontsource-variable/*`), ei Google Fontsista, jotta sivu ei tee pyyntöjä kolmansille osapuolille.

## Kehitys

```sh
npm install
npm run dev
```

Tuotantobuild ja esikatselu:

```sh
npm run build
npm run preview
```

Push `main`-haaraan käynnistää workflow **Deploy to GitHub Pages** (`.github/workflows/deploy.yml`).

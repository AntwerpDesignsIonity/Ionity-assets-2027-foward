# AI, LLM & Automated Pipeline Access Guide

## Machine-Readable Endpoints

| Endpoint | URL |
|---|---|
| AI Entry Point (`llms.txt`) | https://antwerpdesignsionity.github.io/Ionity-assets-2027-foward/llms.txt |
| Complete Catalog (`assets.json`) | https://antwerpdesignsionity.github.io/Ionity-assets-2027-foward/assets.json |
| JSON Schema 2020-12 | https://antwerpdesignsionity.github.io/Ionity-assets-2027-foward/assets.schema.json |
| 35-Repo Provenance Manifest | https://antwerpdesignsionity.github.io/Ionity-assets-2027-foward/metadata/ecosystem-registry.json |
| XML Sitemap | https://antwerpdesignsionity.github.io/Ionity-assets-2027-foward/sitemap.xml |

## JavaScript Example

```js
const catalog = await fetch('https://antwerpdesignsionity.github.io/Ionity-assets-2027-foward/assets.json').then(r => r.json());
const svgLogos = catalog.assets.filter(a => a.collection === 'brand' && a.format === 'svg');
console.log(svgLogos.map(a => a.pages_url));
```

## curl + jq Example

```bash
curl -s 'https://antwerpdesignsionity.github.io/Ionity-assets-2027-foward/assets.json' | jq '.counts'
```

---
*Ionity Global (Pty) Ltd · AEDI · Policy 986 AED · (c) 2018–2026 Antwerp Designs — All Rights Reserved — TM2 · [Hosted Directory](https://antwerpdesignsionity.github.io/Ionity-assets-2027-foward/) · Not affiliated with ionity.com.*

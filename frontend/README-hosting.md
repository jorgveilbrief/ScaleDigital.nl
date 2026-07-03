# Scale Digital — statische website (TransIP hosting)

Deze map bevat een volledig statische React-website. Geen backend, database of API nodig.

## Bouwen

```
npm install
npm run build
```

De productieklare bestanden komen in de map `build/`.

## Uploaden naar TransIP

1. Voer `npm run build` uit.
2. Upload de **inhoud** van de map `build/` naar de `public_html` (of `www`) map van je TransIP webhosting via FTP of het bestandsbeheer.
3. Zorg dat het bestand `.htaccess` (uit `build/`) meegaat — dit regelt caching en compressie.

De website werkt direct, zonder serverconfiguratie.

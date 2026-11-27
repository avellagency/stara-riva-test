# Restoran Stara Riva – web

Statičan sajt za GitHub Pages. HR stranice su u korijenu, a EN stranice u `en/`. Svi dijele `style.css` i `main.js`.

## Objava na GitHub Pages
1. Napravite novi repozitorij i učitajte sve datoteke iz ove mape.
2. Otvorite Settings → Pages → Deploy from branch → `main` / root.
3. Za vlastitu domenu dodajte datoteku `CNAME` (npr. `starariva.hr`) i postavite DNS.

## Prije objave – PROVJERITI
- **Domena**: u svim `.html` datotekama, `sitemap.xml` i `robots.txt` zamijenite `https://starariva.hr/` pravom adresom.
- **main.js, na vrhu**: HOURS (sezona i zimsko radno vrijeme), INSTAGRAM_URL, FACEBOOK_URL, INSTAGRAM_POSTS, WEB3FORMS_KEY (sada `OVDE_KLJUC`, forma je u demo načinu).
- **main.js, MENU**: cijene (sada se prikazuje „xx eura”), deserti, pića i riba po kg.
- **peka.html**: što se još peče, koliko sati ranije se peka naručuje i za najmanje koliko osoba.
- **kontakt.html**: mogu li gosti doći brodom i ima li veza.

## Google
- Pošaljite `sitemap.xml` u Google Search Console.
- Uredite Google Business profil tako da web adresa vodi na ovu stranicu.

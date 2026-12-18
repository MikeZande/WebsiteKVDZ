# Website Kas. van der Zande & Zn.

Deze repo bevat vijf losse designs voor de nieuwe website. Elk design is een volledig zelfstandige Next.js-app in `designs/<naam>`, met eigen code, afbeeldingen en configuratie. De apps delen alleen `node_modules` (npm workspaces).

## Zo start je het project

Je hebt [Node.js](https://nodejs.org) nodig. Open een terminal in de hoofdmap van deze repo en voer uit:

```bash
npm install
npm run dev:all
```

`npm install` hoeft alleen de eerste keer (en na een wijziging in de packages). `npm run dev:all` start alle vijf de designs tegelijk; open daarna de adressen uit de tabel hieronder in je browser. Stoppen doe je met `Ctrl+C` in de terminal.

Wil je maar één design bekijken, gebruik dan het commando uit de kolom "Starten", bijvoorbeeld `npm run dev:rood-goud`.

| Design       | Map                    | Starten                    | Adres                  |
| ------------ | ---------------------- | -------------------------- | ---------------------- |
| Origineel    | `designs/origineel`    | `npm run dev:origineel`    | http://localhost:3000  |
| Rood-goud    | `designs/rood-goud`    | `npm run dev:rood-goud`    | http://localhost:3001  |
| Editoriaal   | `designs/editoriaal`   | `npm run dev:editoriaal`   | http://localhost:3002  |
| Poster       | `designs/poster`       | `npm run dev:poster`       | http://localhost:3003  |
| Modern       | `designs/modern`       | `npm run dev:modern`       | http://localhost:3004  |

## Commando's

```bash
npm install              # eenmalig, vanuit de root
npm run dev:all          # alle vijf tegelijk, elk op een eigen poort
npm run dev:<naam>       # een design los starten
npm run build            # alle designs na elkaar bouwen
npm run build:<naam>     # een design los bouwen
npm run lint             # alle designs linten
```

## Een design toevoegen

1. Kopieer een bestaande map naar `designs/<nieuwe-naam>` en pas `name` en de poort in `package.json` aan.
2. Voeg de naam en poort toe aan `designs` in `scripts/design.mjs`.
3. Voeg `dev:<naam>` en `build:<naam>` toe aan de root `package.json`.
4. Draai `npm install` in de root.

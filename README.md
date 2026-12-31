# StayAdmin

Szállásfoglalási rendszer adminisztrációs felülete Angularban, Angular Material komponensekkel. Webprogramozás 4 beadandó.

## Indítás

Node.js 26 vagy újabb szükséges.

1. Az API-t a saját mappájában kell elindítani (ez nincs benne a repóban):

   ```bash
   npm install
   npm run seed
   npm start
   ```

2. Ezután a kliens, ebben a mappában:

   ```bash
   npm install
   npm start
   ```

3. Belépés: `Admin` / `1234`

## Funkciók

- **Bejelentkezés:** a token a böngészőben tárolódik, így frissítés után is belépve marad a felhasználó. Belépés nélkül a többi oldal nem érhető el.
- **Áttekintés:** a kiválasztott szálláshely mai foglalásai, érkezései és távozásai, a legutóbbi foglalások és a két napon belüli érkezések.
- **Szálláshelyek:** lista kereséssel és kategóriaszűrővel, létrehozás, szerkesztés és törlés megerősítéssel.
- **Foglalások:** összesítő, státuszszűrő, visszaigazolás és lemondás megerősítéssel.

## Parancsok

- `npm start`: fejlesztői szerver
- `npm run build`: éles build

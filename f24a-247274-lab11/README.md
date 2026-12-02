# Lab 11 — The Bolt Counter

Roll number: 247274  
Price per box: Rs. 84  
Database: `boltshop` · Collection: `bolts`

## Run
1. Start MongoDB.
2. Run `npm install`.
3. Run `node seed.js` once to add Raza (2), Noor (1), and Bilal (4).
4. In terminal 1, run `node server.js`.
5. In terminal 2, run `npm run client`.
6. Open `http://localhost:5173`.

Do not run `node seed.js` again after adding sales, because it resets the morning records.

## Scripts
- `npm start` — Express API on port 3000
- `npm run client` — Vite/React page on port 5173
- `npm run check` — prints project values

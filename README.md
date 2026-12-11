# PLN Rates

A React app that shows exchange rates of foreign currencies against the Polish zloty (PLN). Choose a currency and a period, and see the latest rate, the daily change, the lowest and highest value, and a line chart.

Data comes from the public API of the National Bank of Poland (NBP): https://api.nbp.pl/

## Features

- Currencies: USD, EUR, GBP, CHF, UAH
- Periods: 7, 30 or 90 days
- Latest rate, change since the previous day, lowest and highest rate
- Line chart drawn with SVG (no chart library)
- Loading and error states

## Tech stack

React 18, Vite, plain CSS, Fetch API

## Run locally

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

## What I learned

(Write this section in your own words.)

## Ideas for the next version

- Compare two currencies on one chart
- Convert an amount between PLN and a currency
- Tests with Vitest and React Testing Library

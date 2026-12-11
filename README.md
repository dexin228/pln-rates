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

- **Fetching data from an API:** I used the Fetch API with `async/await` to load exchange rates from the National Bank of Poland and checked `response.ok` to handle failed requests.
- **Loading, error and success states:** I stored the request status in state and showed a different message or result for each case, so the user always knows what is happening.
- **Cleaning up effects:** I used `useEffect` with `AbortController` to cancel an unfinished request when the user switches currency or period, so old data cannot replace new data.
- **Splitting code into modules and components:** I moved API calls into `api.js` and the chart into its own `Chart.jsx` component that receives data through props.
- **Transforming API data:** I converted the API response into a simple `{ date, value }` format and calculated the latest rate, the daily change, the lowest and the highest value from it.
- **Drawing a chart with SVG:** I calculated point positions from the data and drew a line chart myself, without a chart library.
- **Reusing React basics:** controlled `select` and buttons, conditional rendering and CSS layout with flexbox and grid.

## Ideas for the next version

- Compare two currencies on one chart
- Convert an amount between PLN and a currency
- Tests with Vitest and React Testing Library

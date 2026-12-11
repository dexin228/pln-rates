const BASE_URL = "https://api.nbp.pl/api/exchangerates/rates/a";

// Returns the last `count` published rates of a currency against PLN.
// Data comes from the public API of the National Bank of Poland (NBP).
export async function fetchRates(code, count, signal) {
  const response = await fetch(
    `${BASE_URL}/${code}/last/${count}/?format=json`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(`Could not load rates (error ${response.status}).`);
  }

  const data = await response.json();
  return data.rates.map((rate) => ({
    date: rate.effectiveDate,
    value: rate.mid,
  }));
}

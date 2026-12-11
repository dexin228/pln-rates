import { useEffect, useState } from "react";
import { fetchRates } from "./api.js";
import Chart from "./Chart.jsx";
import "./App.css";

const CURRENCIES = [
  { code: "USD", name: "US dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British pound" },
  { code: "CHF", name: "Swiss franc" },
  { code: "UAH", name: "Ukrainian hryvnia" },
];

const PERIODS = [
  { count: 7, label: "7 days" },
  { count: 30, label: "30 days" },
  { count: 90, label: "90 days" },
];

export default function App() {
  const [code, setCode] = useState("USD");
  const [count, setCount] = useState(30);
  const [rates, setRates] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");

    fetchRates(code, count, controller.signal)
      .then((data) => {
        setRates(data);
        setStatus("success");
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message);
        setStatus("error");
      });

    // Cancel the request if the user changes the options before it finishes
    return () => controller.abort();
  }, [code, count]);

  const latest = rates.at(-1);
  const previous = rates.at(-2);
  const change = latest && previous ? latest.value - previous.value : 0;
  const values = rates.map((rate) => rate.value);

  return (
    <main className="page">
      <header className="header">
        <h1>PLN exchange rates</h1>
        <p>Average rates from the National Bank of Poland.</p>
      </header>

      <div className="controls">
        <label>
          Currency
          <select value={code} onChange={(event) => setCode(event.target.value)}>
            {CURRENCIES.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.code} - {currency.name}
              </option>
            ))}
          </select>
        </label>

        <div className="periods" role="group" aria-label="Period">
          {PERIODS.map((period) => (
            <button
              key={period.count}
              type="button"
              className={count === period.count ? "chip active" : "chip"}
              onClick={() => setCount(period.count)}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      {status === "loading" && <p className="message">Loading rates...</p>}

      {status === "error" && (
        <p className="message error">
          {error} Check your internet connection and try again.
        </p>
      )}

      {status === "success" && latest && (
        <>
          <section className="summary">
            <div>
              <span className="small">Latest rate ({latest.date})</span>
              <strong className="big">
                1 {code} = {latest.value.toFixed(4)} PLN
              </strong>
            </div>
            <div>
              <span className="small">Change since previous day</span>
              <strong className={change >= 0 ? "up" : "down"}>
                {change >= 0 ? "+" : ""}
                {change.toFixed(4)} PLN
              </strong>
            </div>
            <div>
              <span className="small">Lowest / highest</span>
              <strong>
                {Math.min(...values).toFixed(4)} / {Math.max(...values).toFixed(4)}
              </strong>
            </div>
          </section>

          <Chart data={rates} label={`${code} to PLN exchange rate chart`} />
        </>
      )}
    </main>
  );
}

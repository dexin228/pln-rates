const WIDTH = 640;
const HEIGHT = 240;
const PADDING = 40;

export default function Chart({ data, label }) {
  const values = data.map((point) => point.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const x = (index) =>
    PADDING + (index * (WIDTH - PADDING * 2)) / Math.max(data.length - 1, 1);
  const y = (value) =>
    HEIGHT - PADDING - ((value - min) / range) * (HEIGHT - PADDING * 2);

  const points = data
    .map((point, index) => `${x(index)},${y(point.value)}`)
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={label}
      className="chart"
    >
      <line className="chart-axis" x1={PADDING} x2={WIDTH - PADDING} y1={HEIGHT - PADDING} y2={HEIGHT - PADDING} />
      <polyline className="chart-line" points={points} />
      <text className="chart-label" x={PADDING - 6} y={y(max) + 4} textAnchor="end">
        {max.toFixed(3)}
      </text>
      <text className="chart-label" x={PADDING - 6} y={y(min) + 4} textAnchor="end">
        {min.toFixed(3)}
      </text>
      <text className="chart-label" x={PADDING} y={HEIGHT - 12}>
        {data[0].date}
      </text>
      <text className="chart-label" x={WIDTH - PADDING} y={HEIGHT - 12} textAnchor="end">
        {data[data.length - 1].date}
      </text>
    </svg>
  );
}

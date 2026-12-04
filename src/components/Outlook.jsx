import { convert, temp } from '../services/weather.js';
export default function Outlook({hourly, unit}) {
  const samples = hourly.time.map((time, i) => ({time, value: hourly.temperature_2m[i]})).filter(p => Number.isFinite(p.value)).filter((_,i) => i % 3 === 0);
  if (!samples.length) return null;
  const values = samples.map(p => convert(p.value, unit));
  const low = Math.min(...values), high = Math.max(...values);
  const x = i => 42 + i * 516 / Math.max(1, samples.length - 1);
  const y = v => 106 - (v - low) * 72 / Math.max(1, high - low);
  const points = values.map((v,i) => `${x(i)},${y(v)}`).join(' ');
  return <section className="panel outlook"><h2>Temperature outlook</h2><p className="muted">Next 24 hours · local city time</p><svg viewBox="0 0 600 150" role="img" aria-label="Temperature forecast over the next 24 hours"><line x1="42" y1="115" x2="558" y2="115" stroke="currentColor" opacity=".2"/><polyline points={points} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinejoin="round"/>{samples.map((p,i) => <g key={p.time}><circle cx={x(i)} cy={y(values[i])} r="4" fill="var(--accent)"/><text x={x(i)} y={y(values[i])-12} textAnchor="middle" fill="currentColor" fontSize="12">{temp(p.value,unit)}</text><text x={x(i)} y="139" textAnchor="middle" fill="currentColor" fontSize="11">{p.time.slice(11,16)}</text></g>)}</svg><details><summary>View forecast values</summary><ul className="forecast-list">{samples.map(p => <li key={p.time}>{p.time.replace('T',' ')} — {temp(p.value,unit)}</li>)}</ul></details></section>;
}

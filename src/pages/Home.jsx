import { useEffect, useState } from 'react';
import { cities, getWeather, condition, temp } from '../services/weather.js';
import Outlook from '../components/Outlook.jsx';
export default function Home({unit, setUnit}) {
  const [cityIndex, setCityIndex] = useState(0);
  const [result, setResult] = useState(null);
  const [retry, setRetry] = useState(0);
  const city = cities[cityIndex];
  const requestKey = `${cityIndex}:${retry}`;
  useEffect(() => {
    const controller = new AbortController();
    getWeather(cities[cityIndex], controller.signal)
      .then(data => { if (!controller.signal.aborted) setResult({key: `${cityIndex}:${retry}`, data}); })
      .catch(error => { if (!controller.signal.aborted) setResult({key: `${cityIndex}:${retry}`, error: error.message}); });
    return () => controller.abort();
  }, [cityIndex, retry]);
  const currentResult = result?.key === requestKey ? result : null;
  const data = currentResult?.data;
  const w = data?.current;
  const [description, icon] = w ? condition(w.weather_code, w.is_day) : ['', ''];
  return <>
    <div className="heading"><div><p className="eyebrow">YOUR WEATHER BRIEFING</p><h1>The sky today.</h1><p className="muted">Explore current conditions and plan your day.</p></div><div className="controls"><label htmlFor="city">Location<select id="city" value={cityIndex} onChange={e => setCityIndex(Number(e.target.value))}>{cities.map((c,i) => <option key={c.name} value={i}>{c.name}</option>)}</select></label><div className="unit"><span>Temperature</span><div className="switch">{['C','F'].map(u => <button key={u} aria-pressed={unit === u} onClick={() => setUnit(u)}>°{u}</button>)}</div></div></div></div>
    {!currentResult ? <p className="panel" role="status">Fetching weather for {city.name}…</p> : currentResult.error ? <div className="panel" role="alert"><p>{currentResult.error}</p><button onClick={() => setRetry(n => n+1)}>Try again</button></div> : <>
      <div className="dashboard"><section className="hero"><p className="eyebrow">CURRENT CONDITIONS</p><h2>{city.name}</h2><div className="hero-reading"><div><strong className="temperature">{temp(w.temperature_2m,unit)}</strong><p className="condition">{description}</p><p>Feels like {temp(w.apparent_temperature,unit)}</p></div><span className="weather-icon" aria-hidden="true">{icon}</span></div><p className="update">Model time: {w.time.replace('T',' ')} ({data.timezone_abbreviation})</p></section><section className="panel details"><h2>Atmospheric details</h2><dl>{[['Humidity',w.relative_humidity_2m,'%'],['Wind speed',w.wind_speed_10m,' km/h'],['Surface pressure',w.surface_pressure,' hPa'],['Cloud cover',w.cloud_cover,'%']].map(([name,value,suffix]) => <div key={name}><dt>{name}</dt><dd>{value == null ? '—' : `${value}${suffix}`}</dd></div>)}</dl><button className="quiet" onClick={() => setRetry(n=>n+1)}>↻ Refresh conditions</button></section></div>
      <Outlook hourly={data.hourly} unit={unit}/>
    </>}
  </>;
}

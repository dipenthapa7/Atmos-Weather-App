export const cities = [
  { name: 'Kathmandu, Nepal', lat: 27.7172, lon: 85.3240 },
  { name: 'Pokhara, Nepal', lat: 28.2096, lon: 83.9856 },
  { name: 'Biratnagar, Nepal', lat: 26.4525, lon: 87.2718 },
  { name: 'Nepalgunj, Nepal', lat: 28.0500, lon: 81.6167 },
  { name: 'Janakpur, Nepal', lat: 26.7288, lon: 85.9263 }
];
export async function getWeather(city, signal) {
  const query = new URLSearchParams({latitude: city.lat, longitude: city.lon,
    current: 'temperature_2m,relative_humidity_2m,weather_code,apparent_temperature,wind_speed_10m,surface_pressure,cloud_cover,is_day',
    hourly: 'temperature_2m', forecast_hours: '24', timezone: 'auto'});
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${query}`, {signal});
  if (!response.ok) throw new Error('Weather service is unavailable.');
  const data = await response.json();
  if (!data.current || !data.hourly) throw new Error('Weather data is missing.');
  return data;
}
export function condition(code, day) {
  if (code === 0) return [day ? 'Clear sky' : 'Clear night', day ? '☀' : '☾'];
  if (code <= 2) return ['Partly cloudy', '⛅'];
  if (code === 3) return ['Overcast', '☁'];
  if ([45,48].includes(code)) return ['Fog', '≋'];
  if ([51,53,55,56,57].includes(code)) return ['Drizzle', '🌦'];
  if ([61,63,65,66,67,80,81,82].includes(code)) return ['Rain', '🌧'];
  if ([71,73,75,77,85,86].includes(code)) return ['Snow', '❄'];
  if ([95,96,99].includes(code)) return ['Thunderstorm', '⛈'];
  return ['Unknown conditions', '—'];
}
export const convert = (c, unit) => unit === 'F' ? c * 9 / 5 + 32 : c;
export const temp = (c, unit) => Number.isFinite(c) ? `${Math.round(convert(c, unit))}°${unit}` : '—';

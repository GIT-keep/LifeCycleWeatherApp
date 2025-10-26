import axios from 'axios';

const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; // Replace with your API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export async function getWeather(city) {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        units: 'metric',
        appid: API_KEY,/*Didnt give any for security purposes but it does work */
      },
    });
    return {
      temp: response.data.main.temp,
      condition: response.data.weather[0].main,
    };
  } catch (error) {
    console.error('Weather fetch error:', error);
    return { temp: '-', condition: 'N/A' };
  }
}

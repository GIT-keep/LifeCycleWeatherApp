<template>
  <div class="weather-card">
    <h2>{{ city }}</h2>
    <p>Temperature: {{ weather.temp }}°C</p>
    <p>Condition: {{ weather.condition }}</p>
  </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount, onBeforeUpdate, onUpdated, onUnmounted } from 'vue';
import { getWeather } from '../services/weatherService';

export default {
  props: ['city'],
  setup(props) {
    const weather = ref({ temp: 0, condition: '' });
    let timer = null;

    const fetchWeather = async () => {
      weather.value = await getWeather(props.city);
    };

    onMounted(() => {
      fetchWeather();
      timer = setInterval(fetchWeather, 600000); // Refresh every 10 mins
    });

    onBeforeUpdate(() => console.log(`${props.city} will update`));
    onUpdated(() => console.log(`${props.city} updated`));

    onBeforeUnmount(() => clearInterval(timer));
    onUnmounted(() => console.log(`${props.city} removed`));

    return { weather };
  },
};
</script>

<style scoped>
.weather-card {
  border: 1px solid #ccc;
  padding: 16px;
  border-radius: 8px;
  margin: 8px;
  width: 200px;
  text-align: center;
}
</style>

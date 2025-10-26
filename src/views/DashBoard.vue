<template>
  <div>
    <h1>Weather Dashboard</h1>
    <CitySelector :cities="cities" @add-city="addCity" />
    <div class="cards">
      <WeatherCard v-for="city in cities" :key="city" :city="city" />
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import CitySelector from './CitySelector.vue';
import WeatherCard from './WeatherCard.vue';

export default {
  components: { CitySelector, WeatherCard },
  setup() {
    const cities = ref(['New York', 'London', 'Tokyo']);

    const addCity = (city) => cities.value.push(city);

    onMounted(() => console.log('Dashboard mounted'));
    onBeforeUnmount(() => console.log('Dashboard will unmount'));

    return { cities, addCity };
  },
};
</script>

<style scoped>
.cards {
  display: flex;
  flex-wrap: wrap;
}
</style>

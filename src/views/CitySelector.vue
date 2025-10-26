<template>
  <div>
    <input v-model="newCity" placeholder="Enter city" />
    <button @click="addCity">Add City</button>
  </div>
</template>

<script>
import { ref, watch, onMounted } from 'vue';

export default {
  props: ['cities'],
  setup(props, { emit }) {
    const newCity = ref('');

    const addCity = () => {
      if (newCity.value.trim() && !props.cities.includes(newCity.value.trim())) {
        emit('add-city', newCity.value.trim());
        newCity.value = '';
      }
    };

    watch(() => props.cities, (newVal) => console.log('Cities updated:', newVal));
    onMounted(() => console.log('CitySelector mounted'));

    return { newCity, addCity };
  },
};
</script>

<style scoped>
input {
  padding: 6px;
  margin-right: 6px;
}
button {
  padding: 6px 12px;
}
</style>

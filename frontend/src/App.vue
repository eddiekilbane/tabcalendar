<template>
  <div class="p-4 text-white bg-gray-900 min-h-screen">
    <h1 class="text-2xl font-bold mb-4">📅 Family Calendar</h1>
    <div v-if="events.length === 0">Loading...</div>
    <ul>
      <li v-for="(event, i) in events" :key="i" class="mb-2">
        <strong>{{ event.title }}</strong><br>
        <small>
          {{ new Date(event.start).toLocaleString() }} 
          → 
          {{ new Date(event.end).toLocaleString() }}
        </small>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const events = ref([]);

onMounted(async () => {
  const res = await fetch("/api/events");
  events.value = await res.json();
});
</script>

<style>
body {
  font-family: sans-serif;
}
</style>

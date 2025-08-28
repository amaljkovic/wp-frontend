<template>
  <article class="border p-12 rounded mb-12">
    <h3><router-link :to="`/events/${event.id}`">{{ event.title }}</router-link></h3>
    <p>{{ event.description }}</p>
    <small>{{ new Date(event.creation_date).toLocaleDateString() }} • {{ event.category?.name }}</small>
  </article>
</template>
<script setup>
defineProps({ event: Object })
</script>
<template>
  <div style="display:flex; gap:8px; align-items:center; margin:16px 0">
    <button :disabled="page<=1" @click="$emit('update:page', page-1)">Prev</button>
    <span>Strana {{ page }} / {{ totalPages }}</span>
    <button :disabled="page>=totalPages" @click="$emit('update:page', page+1)">Next</button>
  </div>
</template>
<script setup>
defineProps({ page: Number, totalPages: Number })
defineEmits(['update:page'])
</script>
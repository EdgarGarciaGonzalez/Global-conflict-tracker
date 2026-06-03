<template>
  <div class="status-badge" :class="status">
    <span class="dot"></span>
    <slot>{{ label }}</slot>
  </div>
</template>

<script setup>
defineProps({
  status: {
    type: String,
    required: true
  },
  label: {
    type: String,
    default: ''
  }
})
</script>

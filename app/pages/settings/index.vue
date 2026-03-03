<template>
    <p>Đây là trang Settings.</p>
</template>

<script setup>
definePageMeta({
  layout: 'admin',
  middleware: 'auth',
  role: ['Admin']
})
</script>
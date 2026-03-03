<template>
    <h1>Chào mừng bạn đã đăng nhập thành công!</h1>
    <p>Đây là trang Dashboard đầu tiên của bạn.</p>
</template>

<script setup>
definePageMeta({
  layout: 'admin',
  middleware: 'auth',
  role: ['Admin', 'User']
})
</script>
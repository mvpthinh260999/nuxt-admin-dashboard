<template>
  <v-form v-model="isFormValid" @submit.prevent="handleLogin">
    <v-text-field
      v-model="email"
      label="Email"
      variant="outlined"
      :rules="[
        v => !!v || 'Email là bắt buộc',
        v => /.+@.+\..+/.test(v) || 'Email không hợp lệ'
      ]"
    ></v-text-field>

    <v-text-field
      v-model="password"
      label="Mật khẩu"
      type="password"
      variant="outlined"
      :rules="[v => !!v || 'Mật khẩu là bắt buộc']"
    ></v-text-field>

    <v-btn 
      type="submit" 
      :disabled="!isFormValid" 
      :loading="loading"
    >
      Đăng nhập
    </v-btn>
  </v-form>
</template>

<script setup>
definePageMeta({
  layout: false
})
const email = ref('')
const password = ref('')
const loading = ref(false)

const isFormValid = ref(false) 
const auth = useAuthStore()

const handleLogin = async () => {
  if (!isFormValid.value) return 

  loading.value = true
  
  // Giả lập API call
  setTimeout(() => {
    auth.login({ name: 'Thịnh Admin', email: email.value, role: "Admin" }, "ABC_123_XYZ")
    loading.value = false
    navigateTo('/')
  }, 1000)
}
</script>
<!-- <template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card elevation="2">
          <v-card-title class="d-flex align-center pe-2">
            <v-icon icon="mdi-account-group" class="me-2"></v-icon>
            Danh sách người dùng
            <v-spacer></v-spacer>
            <v-text-field v-model="search" prepend-inner-icon="mdi-magnify" label="Tìm kiếm..." single-line hide-details
              variant="outlined" density="compact" style="max-width: 300px;"></v-text-field>
          </v-card-title>

          <v-divider></v-divider>

          <v-btn color="primary" class="mb-4" prepend-icon="mdi-plus" @click="dialog = true">
            Thêm người dùng
          </v-btn>

          <v-dialog v-model="dialog" max-width="500px">
            <v-card title="Thêm người dùng mới">
              <v-card-text>
                <v-form ref="form" v-model="isFormValid">
                  <v-container>
                    <v-row>
                      <v-col cols="12">
                        <v-text-field v-model="newUser.name" label="Họ tên" variant="outlined" required
                          :rules="[v => !!v || 'Tên không được để trống']"></v-text-field>
                      </v-col>
                      <v-col cols="12">
                        <v-text-field v-model="newUser.email" label="Email" variant="outlined" required
                          :rules="[v => /.+@.+\..+/.test(v) || 'Email không hợp lệ']"></v-text-field>
                      </v-col>
                      <v-col cols="12">
                        <v-select v-model="newUser.role" :items="['Admin', 'User', 'Editor']" label="Vai trò"
                          variant="outlined"></v-select>
                      </v-col>
                    </v-row>
                  </v-container>
                </v-form>
              </v-card-text>

              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="grey-darken-1" variant="text" @click="close">Hủy</v-btn>
                <v-btn color="primary" variant="elevated" :disabled="!isFormValid" :loading="loadingSave" @click="save">
                  Lưu lại
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>

          <v-data-table :headers="headers" :items="users" :search="search" :items-per-page="5" :loading="pending"
            loading-text="Đang tải dữ liệu..." class="elevation-1">
            <template v-slot:item.status="{ item }">
              <v-chip :color="item.status === 'Active' ? 'success' : 'error'" size="small" label>
                {{ item.status }}
              </v-chip>
            </template>

            <template v-slot:item.actions="{ item }">
              <v-icon size="small" class="me-2" color="primary" @click="editUser(item)">
                mdi-pencil
              </v-icon>
              <v-icon size="small" color="error" @click="deleteUser(item)">
                mdi-delete
              </v-icon>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
  <v-alert v-if="error" type="error" class="mb-4">
    Ôi hỏng rồi! Không thể kết nối đến máy chủ.
  </v-alert>
</template> -->

<template>
  <v-card title="Danh sách người dùng">
    <v-data-table :headers="headers" :items="users" :search="search" :items-per-page="5" :loading="pending"
            loading-text="Đang tải dữ liệu..." class="elevation-1">
            <template v-slot:item.status="{ item }">
              <v-chip :color="item.status === 'Active' ? 'success' : 'error'" size="small" label>
                {{ item.status }}
              </v-chip>
            </template>

            <template v-slot:item.actions="{ item }">
              <v-icon size="small" class="me-2" color="primary" @click="editUser(item)">
                mdi-pencil
              </v-icon>
              <v-icon size="small" color="error" @click="deleteUser(item)">
                mdi-delete
              </v-icon>
            </template>
          </v-data-table>
  </v-card>
</template>

<script setup>
definePageMeta({
  layout: 'admin',
  middleware: 'auth',
  role: ['Admin']
})

const search = ref('')

// Cấu hình các cột của bảng
const headers = [
  { title: 'ID', key: 'id', align: 'start' },
  { title: 'Họ tên', key: 'name' },
  { title: 'Email', key: 'email' },
  // { title: 'Vai trò', key: 'role' },
  // { title: 'Trạng thái', key: 'status' },
  { title: 'Công ty', key: 'company.name' }, // Truy cập object con cực dễ
  { title: 'Thao tác', key: 'actions', sortable: false },
]

// Dữ liệu mẫu (Mock Data)
// const users = ref([
//   { id: 1, name: 'Nguyễn Văn Thịnh', email: 'thinh@admin.com', role: 'Admin', status: 'Active' },
//   { id: 2, name: 'Trần Thị Hoa', email: 'hoa@gmail.com', role: 'User', status: 'Active' },
//   { id: 3, name: 'Lê Văn Tèo', email: 'teo@gmail.com', role: 'Editor', status: 'Inactive' },
//   { id: 4, name: 'Phạm Bình', email: 'binh@company.com', role: 'User', status: 'Active' },
//   { id: 5, name: 'Hoàng Lan', email: 'lan@gmail.com', role: 'User', status: 'Inactive' },
// ])

const { data: users, pending, error } = await useFetch('https://jsonplaceholder.typicode.com/users')


const editUser = (item) => {
  alert('Đang sửa người dùng: ' + item.name)
}

const deleteUser = (item) => {
  // if (confirm('Bạn có chắc muốn xóa ' + item.name + '?')) {
  //   users.value = users.value.filter(u => u.id !== item.id)
  // }
  alert('Xóa User ID: ' + item.id)
}

const dialog = ref(false)
const isFormValid = ref(false)

// Khởi tạo đối tượng trắng để nhập liệu
const newUser = ref({
  name: '',
  email: '',
  role: 'User'
})

const close = () => {
  dialog.value = false
  newUser.value = { name: '', email: '', role: 'User' }
}

const loadingSave = ref(false)
const save = async () => {
  if (isFormValid.value) {
    loadingSave.value = true

    try {
      await $fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        body: newUser.value
      })
      await refresh()

      close()
    } catch (err) {
      alert('Có lỗi khi lưu dữ liệu!')
    } finally {
      loadingSave.value = false
    }
  }
}
</script>
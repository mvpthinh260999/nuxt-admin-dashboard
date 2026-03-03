<template>
    <v-layout>
        <v-navigation-drawer v-model="drawer">
            <v-list density="compact" nav>
                <template v-for="item in menuItems" :key="item.title">
                    <v-list-item v-if="canAccess(item)" :prepend-icon="item.icon" :title="item.title"
                    :to="item.to"></v-list-item>
                </template>
            </v-list>
        </v-navigation-drawer>
        
        <v-app-bar>
            <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
            <v-app-bar-title>Hệ Thống Quản Trị Nuxt 4</v-app-bar-title>
            <v-btn icon @click="toggleTheme">
                <v-icon>
                    {{ theme.global.current.value.dark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}
                </v-icon>
                <v-tooltip activator="parent" location="bottom">
                    Bật chế độ {{ theme.global.current.value.dark ? 'Sáng' : 'Tối' }}
                </v-tooltip>
            </v-btn>
            <v-menu min-width="200px" rounded>
                <template v-slot:activator="{ props }">
                    <v-btn icon v-bind="props">
                        <v-avatar color="info">
                            <v-icon icon="mdi-account-circle"></v-icon>
                        </v-avatar>
                    </v-btn>
                </template>
                <v-card>
                    <v-card-text>
                        <div class="mx-auto text-center">
                            <h3>{{ auth.user?.name }}</h3>
                            <p class="text-caption mt-1">{{ auth.user?.email }}</p>
                            <v-divider class="my-3"></v-divider>
                            <v-btn variant="text" rounded @click="handleLogout" color="error">
                                Đăng xuất
                            </v-btn>
                        </div>
                    </v-card-text>
                </v-card>
            </v-menu>
        </v-app-bar>

        <v-main>
            <v-container fluid>
                <v-breadcrumbs :items="breadcrumbs" class="pa-0 ma-0">
                    <template v-slot:divider>
                        <v-icon icon="mdi-chevron-right"></v-icon>
                    </template>
                </v-breadcrumbs>
                <slot />
            </v-container>
        </v-main>
    </v-layout>
</template>

<script setup>
definePageMeta({
    middleware: 'auth'
})
const auth = useAuthStore()

const handleLogout = () => {
    auth.logout()
}

const theme = useTheme()
const themeCookie = useCookie('app_theme')
theme.global.name.value = themeCookie.value || 'light'

const drawer = ref(true)

const toggleTheme = () => {
    const newTheme = theme.global.current.value.dark ? 'light' : 'dark'
    theme.global.name.value = newTheme
    themeCookie.value = newTheme
}

const route = useRoute()

const breadcrumbs = computed(() => {
    const pathArray = route.path.split('/').filter((i) => i)
    const items = [
        {
            title: 'Dashboard',
            disabled: false,
            to: '/',
        },
    ]

    pathArray.forEach((path, index) => {
        const title = path.charAt(0).toUpperCase() + path.slice(1)
        const to = '/' + pathArray.slice(0, index + 1).join('/')
        items.push({
            title: title,
            disabled: index === pathArray.length - 1,
            to: to,
        })
    })

    return items
})

const menuItems = [
    { title: 'Dashboard', icon: 'mdi-view-dashboard', to: '/' },
    { title: 'Người dùng', icon: 'mdi-account-group', to: '/users', requiredRole: 'Admin' },
    { title: 'Cài đặt', icon: 'mdi-cog', to: '/settings', requiredRole: 'Admin' },
]

const canAccess = (item) => {
    if (!item.requiredRole) return true
    return auth.user?.role === item.requiredRole
}
</script>
export const useAuthStore = defineStore('auth', {
    state: () => {
        const authCookie = useCookie('auth_token', {
            maxAge: 60 * 60 * 24 * 7,
            path: '/'
        })

        return {
            token: authCookie.value || null,
            user: useCookie('user_info').value || null
        }
    },

    getters: {
        isLoggedIn: (state) => !!state.token
    },

    actions: {
        login(userData, tokenValue) {
            const authCookie = useCookie('auth_token')
            const userCookie = useCookie('user_info')

            this.token = tokenValue
            this.user = userData

            authCookie.value = tokenValue
            userCookie.value = userData
        },

        logout() {
            const authCookie = useCookie('auth_token')
            const userCookie = useCookie('user_info')

            this.token = null
            this.user = null

            authCookie.value = null
            userCookie.value = null

            return navigateTo('/login')
        }
    }
})
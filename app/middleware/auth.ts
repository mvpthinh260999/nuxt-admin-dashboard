export default defineNuxtRouteMiddleware((to, from) => {
    const auth = useAuthStore()
    if (!auth.isLoggedIn && to.path !== '/login') {
        return navigateTo('/login')
    }

    const requiredRoles = to.meta.role as string[] | string

    if (requiredRoles) {
        const rolesArray = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles]
        const userRole = (auth.user as any)?.role

        const hasPermission = userRole === 'Admin' || rolesArray.includes(userRole)

        if (!hasPermission) {
            console.warn(`Truy cập bị từ chối: Trang này dành cho ${requiredRoles}`)
            console.log(`Truy cập bị từ chối: Trang này dành cho ${requiredRoles}`)
            return navigateTo('/')
        }
    }
})

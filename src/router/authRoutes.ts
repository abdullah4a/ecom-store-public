// make route

// make route
import type { RouteRecordRaw } from 'vue-router'
import LoginPage from '../views/auth/LoginPage.vue'
import AuthLayout from '../layout/AuthLayout.vue'

const routes: Array<RouteRecordRaw> = [
    {
        path: '/auth/login',
        name: 'login',
        component: LoginPage,
        meta: { requiresAuth: false, title: 'Login', layout: AuthLayout }
    },
    // Signup Route
    {
        path: '/auth/signup',
        name: 'signup',
        component: () => import('../views/auth/SignUpPage.vue'),
        meta: { requiresAuth: false, title: 'Sign Up', layout: AuthLayout }
    }

]

export default routes
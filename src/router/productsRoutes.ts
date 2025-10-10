// make route

// make route
import type { RouteRecordRaw } from 'vue-router'
import productListPage from '../views/product/productListPage.vue'

const routes: Array<RouteRecordRaw> = [
    {
        path: '/products',
        name: 'productList',
        component: productListPage,
    },
    {
        path: '/products/:id',
        name: 'productDetails',
        component: () => import('../views/product/DetailsPage.vue'),
    }
]

export default routes
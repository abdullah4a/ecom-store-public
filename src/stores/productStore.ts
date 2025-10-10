
// Create a product store using Pinia
import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { IProduct } from '../utils/types';
import productInformation from '../utils/data/productsInformation.json';


export const useProductStore = defineStore('productStore', () => {
    // State: List of products
    const products = ref<IProduct[]>(productInformation);
    // Action: Fetch products (simulated here with static data)
    const fetchProducts = () => {
        // In a real application, you would fetch this data from an API
        products.value = productInformation;
        return new Promise<void>((resolve) => {
            // Simulate async delay
            setTimeout(() => resolve(), 500);
        });
    }

    return { products, fetchProducts };
});
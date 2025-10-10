<template>
    <!-- Product List Page using Quasar Framework and Composition API -->
    <q-page class="">
        <div class="q-pa-md">
            <q-card>
                <q-card-section class="row items-center">
                    <div class="text-h5">Product List</div>
                </q-card-section>
                <q-card-section class="row items-center">
                    <!-- Filters -->
                    <q-input 
                        outlined 
                        flat 
                        rounded 
                        dense 
                        :clearable="true" 
                        icon="search" 
                        v-model="filter"
                        label="Search Products" 
                        class="full-width"
                        :disable="loading"
                    />
                </q-card-section>
            </q-card>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="q-pa-xl text-center">
            <q-spinner-dots color="primary" size="3rem" />
            <div class="text-h6 text-grey-7 q-mt-md">Loading products...</div>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="q-pa-xl text-center">
            <q-icon name="error_outline" size="4rem" color="negative" />
            <div class="text-h6 text-grey-7 q-mt-md">Failed to load products</div>
            <div class="text-body2 text-grey-6 q-mb-md">{{ error }}</div>
            <q-btn 
                color="primary" 
                label="Retry" 
                @click="loadProducts"
                unelevated
            />
        </div>

        <!-- Products Grouped by Category -->
        <div v-else class="q-pa-md">
            <div 
                v-for="(group, categoryName) in filteredProductsByCategory" 
                :key="categoryName"
                class="q-mb-xl"
            >
                <!-- Category Header -->
                <div class="row items-center justify-between q-mb-md">
                    <div class="text-h6 text-weight-medium">{{ categoryName }}</div>
                    <q-btn 
                        flat 
                        dense 
                        color="primary" 
                        label="See More" 
                        @click="viewAllProducts(group.categoryId)"
                    />
                </div>

                <!-- Products in this Category -->
                <div class="row q-col-gutter-md">
                    <div 
                        v-for="product in group.visibleProducts" 
                        :key="product.id" 
                        class="col-12 col-sm-6 col-md-4 col-lg-3"
                    >
                        <product-information-card :product="product" />
                    </div>
                </div>

                <q-separator class="q-mt-lg" />
            </div>

            <!-- No Results Message -->
            <div v-if="Object.keys(filteredProductsByCategory).length === 0" class="text-center q-pa-xl">
                <q-icon name="search_off" size="4rem" color="grey-5" />
                <div class="text-h6 text-grey-7 q-mt-md">No products found</div>
                <div class="text-body2 text-grey-6">Try adjusting your search</div>
            </div>
        </div>
    </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { QPage, QCard, QCardSection, QInput, QBtn, QSeparator, QIcon, QSpinnerDots } from 'quasar';
import ProductInformationCard from '../../components/product/ProductInformationCard.vue';
import type { IProduct } from '../../utils/types';
import { useProductStore } from '../../stores/productStore';

const router = useRouter();
const filter = ref('');
const maxProductsPerCategory = ref(4);

const productStore = useProductStore();
const productList = ref<IProduct[]>([]);

// Loading and error states
const loading = ref(false);
const error = ref<string | null>(null);

// Filter products based on search
const filteredProducts = computed(() => {
    if (!filter.value) return productList.value;
    
    const searchTerm = filter.value.toLowerCase();
    return productList.value.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.name.toLowerCase().includes(searchTerm)
    );
});

// Group filtered products by category
const filteredProductsByCategory = computed(() => {
    const grouped: Record<string, { 
        categoryId: number, 
        products: typeof productList.value,
        visibleProducts: typeof productList.value 
    }> = {};
    
    filteredProducts.value.forEach(product => {
        const categoryName = product.category.name;
        
        if (!grouped[categoryName]) {
            grouped[categoryName] = {
                categoryId: product.category.id,
                products: [],
                visibleProducts: []
            };
        }
        
        grouped[categoryName].products.push(product);
    });
    
    // Limit visible products per category
    Object.keys(grouped).forEach(categoryName => {
        const category = grouped[categoryName] ?? { products: [], visibleProducts: [], categoryId: 0 };
        category.visibleProducts = category.products.slice(0, maxProductsPerCategory.value);
    });
    
    return grouped;
});

// Navigate to category page to see all products
const viewAllProducts = (categoryId: number) => {
    router.push({ 
        path: `/products/category/${categoryId}`,
    });
};

// Load products with proper error handling
const loadProducts = async () => {
    loading.value = true;
    error.value = null;
    
    try {
        await productStore.fetchProducts();
        productList.value = productStore.products;
    } catch (err) {
        error.value = err instanceof Error ? err.message : 'An unexpected error occurred';
        console.error('Failed to fetch products:', err);
    } finally {
        loading.value = false;
    }
};

// Load products on mount
onMounted(() => {
    loadProducts();
});
</script>

<style lang="scss" scoped>
</style>
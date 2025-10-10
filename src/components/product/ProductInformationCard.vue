<!-- Display Ecom Product Information Card using Quasar Framework and Composition API -->

<template>
    <q-card class="">
        <q-card-section>
            <div class="text-h6">{{ product.name }}</div>
            <div class="text-subtitle2">Price: ${{ product.price }}</div>
            <div class="text-body1">{{ product.description }}</div>
        </q-card-section>

        <q-separator />

        <q-card-actions align="right">
            <q-btn flat label="Add to Cart" color="primary" @click="addToCart" />
        </q-card-actions>
    </q-card>
</template>

<script setup lang="ts">
import { defineProps } from 'vue';
import { QCard, QCardSection, QSeparator, QCardActions, QBtn } from 'quasar';
const props = defineProps<{
    product: {
        id: number;
        name: string;
        price: number;
        description: string;
    };
}>();
const addToCart = () => {
    console.log(`Product ${props.product.name} added to cart.`);
};
</script>

<style scoped>
</style>
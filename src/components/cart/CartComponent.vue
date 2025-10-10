<!-- Shopping Cart Dialog Component -->
<template>
  <q-dialog v-model="isOpen" persistent>
    <q-card>
      <q-card-section>
        <div class="text-h6">Shopping Cart</div>
      </q-card-section>

      <q-card-section>
        <q-list>
          <q-item v-for="item in cartItems" :key="item.id">
            <q-item-section>{{ item.name }}</q-item-section>
            <q-item-section>{{ item.price }}</q-item-section>
          </q-item>
        </q-list>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn label="Close" @click="closeCart" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { QDialog, QCard, QCardSection, QCardActions, QBtn, QList, QItem, QItemSection } from 'quasar';
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['update:modelValue']);
const isOpen = ref(props.modelValue);

const cartItems = ref([
  { id: 1, name: 'Product 1', price: 29.99 },
  { id: 2, name: 'Product 2', price: 49.99 },
]);
const closeCart = () => {
    isOpen.value = false;
    emit('update:modelValue', false);
};

watch(
    () => props.modelValue,
    (newVal) => {
        isOpen.value = newVal;
    }
    );

</script>

<style scoped>

</style>
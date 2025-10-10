<template>
  <q-drawer 
    show-if-above 
    :model-value="modelValue" 
    @update:model-value="$emit('update:modelValue', $event)"
    side="left" 
    bordered
    behavior="default"
  >
    <q-list>
      <q-item-label header class="text-h6">Menu</q-item-label>
      <q-item 
        v-for="item in menuItems" 
        :key="item.name" 
        clickable 
        v-ripple
        :to="item.path"
        exact
      >
        <q-item-section>
          <q-item-label>{{ item.name }}</q-item-label>
        </q-item-section>
      </q-item>
    </q-list>
  </q-drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { QDrawer, QList, QItem, QItemSection, QItemLabel } from 'quasar'

const props = defineProps({
  modelValue: {
    type: Boolean,
  },
})

const emit = defineEmits(['update:modelValue'])

const menuItems = ref([
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
])
</script>
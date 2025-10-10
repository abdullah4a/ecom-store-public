<!-- Top Navigation Bar Component using Quasar and Vue 3 Composition API -->

<template>
  <q-header elevated>
    <q-toolbar>
      <q-btn flat round dense icon="menu" @click="toggleLeftDrawer" aria-label="Menu" />
      <q-toolbar-title>My Ecom Store</q-toolbar-title>
      <q-btn flat round dense icon="shopping_cart" @click="goToCart" aria-label="Cart" />
      <q-btn flat round dense icon="account_circle" @click="goToProfile" aria-label="Profile" />
    </q-toolbar>
  </q-header>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { QHeader, QToolbar, QBtn, QToolbarTitle } from 'quasar'


const router = useRouter()
const emit = defineEmits(['toggle-left-drawer'])

const leftDrawerOpen = ref(false)
const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value
  emit('toggle-left-drawer', leftDrawerOpen.value)
}
const goToCart = () => {
  router.push({ name: 'Cart' })
}
const goToProfile = () => {
  router.push({ name: 'Profile' })
}

</script>
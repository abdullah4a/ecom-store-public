<!-- Settings Account Bar -->

<template>
  <q-header elevated>
    <q-toolbar>
      <q-btn flat round dense icon="arrow_back" @click="goBack" aria-label="Back" />
      <q-toolbar-title>Account Settings</q-toolbar-title>
    </q-toolbar>
  </q-header>
</template>
<script setup lang="ts">
import { useRouter } from 'vue-router'
import { QHeader, QToolbar, QBtn, QToolbarTitle } from 'quasar'

const router = useRouter()
const goBack = () => {
  router.back()
}

</script>